/**
 * Image Upload Utility — Firestore-only (no Firebase Storage)
 * 
 * Architecture:
 * 1. User selects image from device
 * 2. Image is compressed client-side using Canvas API
 * 3. Compressed image is returned as a base64 data URI
 * 4. Data URI is stored directly in Firestore document fields
 * 5. <img src="data:image/jpeg;base64,..."> renders natively
 * 
 * No Firebase Storage. No CORS issues. Completely free.
 */

import { saveImageToFirestore, deleteImageFromFirestore } from './imageStore';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB (before compression)
const MAX_WIDTH = 1024; // Max dimension after compression
const COMPRESSION_QUALITY = 0.7; // JPEG quality (0.0 - 1.0)

/**
 * Compress an image file using the Canvas API
 * @param {File} file - Image file to compress
 * @returns {Promise<string>} Base64 data URI of compressed image
 */
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read file'));

    reader.onload = (e) => {
      const img = new Image();

      img.onerror = () => reject(new Error('Failed to load image for compression'));

      img.onload = () => {
        let { width, height } = img;

        // Scale down if larger than MAX_WIDTH (maintain aspect ratio)
        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        // Also scale down by height if still too tall
        if (height > MAX_WIDTH) {
          width = Math.round((width * MAX_WIDTH) / height);
          height = MAX_WIDTH;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Compress to JPEG for best size reduction
        const dataUrl = canvas.toDataURL('image/jpeg', COMPRESSION_QUALITY);
        resolve(dataUrl);
      };

      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Upload an image by compressing it client-side and storing it in portfolioImages collection
 * Returns data URI for instant preview in UI, while already stored safely in Firestore & IndexedDB
 * 
 * @param {File} file - Image file to upload
 * @param {string} folder - Category folder
 * @param {function} onProgress - Callback for upload progress (0-100)
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export async function uploadImage(file, folder = 'general', onProgress = null) {
  try {
    // Validate file exists
    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error('Only JPG, PNG, WebP, and GIF images are allowed');
    }

    // Validate file size (before compression)
    if (file.size > MAX_SIZE) {
      throw new Error('Image size must be less than 5MB');
    }

    // Start compression
    if (onProgress) onProgress(20);

    const dataUrl = await compressImage(file);

    if (onProgress) onProgress(60);

    // Save into its own Firestore document & cache locally
    await saveImageToFirestore(dataUrl);

    if (onProgress) onProgress(90);

    // Brief pause for smooth visual feedback
    await new Promise((r) => setTimeout(r, 200));

    if (onProgress) onProgress(100);

    // Log compression stats
    const originalKB = Math.round(file.size / 1024);
    const compressedKB = Math.round((dataUrl.length * 3) / 4 / 1024); // base64 → bytes
    console.log(
      `✅ Image compressed & stored: ${originalKB}KB → ~${compressedKB}KB (${Math.round((1 - compressedKB / originalKB) * 100)}% reduction)`
    );

    return { success: true, url: dataUrl };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Delete an image reference
 * 
 * @param {string} url - The image URL or data URI to delete
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function deleteImage(url) {
  try {
    if (!url) return { success: true };

    // Clean up Firestore individual document and local cache
    await deleteImageFromFirestore(url);

    // Legacy: clean up Firebase Storage files if URL is from Storage
    if (url.includes('firebase') && url.includes('firebasestorage')) {
      try {
        const { storage } = await import('../firebase');
        const { ref, deleteObject } = await import('firebase/storage');

        const decodedUrl = decodeURIComponent(url);
        const pathMatch = decodedUrl.match(/\/o\/(.+?)\?/);

        if (pathMatch) {
          const filePath = pathMatch[1];
          const storageRef = ref(storage, filePath);
          await deleteObject(storageRef);
        }
      } catch (storageError) {
        console.warn('Could not clean up legacy Storage file:', storageError.message);
      }
    }

    return { success: true };
  } catch (error) {
    console.warn('Failed to delete image:', error);
    return { success: false, error: error.message };
  }
}
