import { db } from '../firebase';
import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';

const CV_COLLECTION = 'cv';
const CV_DOC_ID = 'current';
const CV_FILES_COLLECTION = 'cvFiles';
const CHUNK_SIZE = 500 * 1024; // 500KB per chunk to stay well under 1MB Firestore limit

// In-memory cache for active blob URLs
const blobCache = {
  regular: null,
  ats: null,
};

/**
 * Helper: Convert Base64 string to a Blob
 */
function base64ToBlob(base64Data, contentType = 'application/pdf') {
  const base64Clean = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
  const byteCharacters = atob(base64Clean);
  const sliceSize = 1024;
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    byteArrays.push(new Uint8Array(byteNumbers));
  }

  return new Blob(byteArrays, { type: contentType });
}

/**
 * Helper: Read a File as Base64 Data URL
 */
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Helper: Save data URL in Firestore with chunking support
 */
async function saveFileDataToFirestore(type, dataUrl, fileName, fileSize) {
  const totalChunks = Math.ceil(dataUrl.length / CHUNK_SIZE);

  if (totalChunks <= 1) {
    // Single document
    await setDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv`), {
      data: dataUrl,
      fileName,
      fileSize,
      chunks: 1,
      updatedAt: new Date().toISOString(),
    });
  } else {
    // Chunked documents
    for (let i = 0; i < totalChunks; i++) {
      const chunkData = dataUrl.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      await setDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv_chunk_${i}`), {
        data: chunkData,
        index: i,
      });
    }

    await setDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv`), {
      fileName,
      fileSize,
      chunks: totalChunks,
      updatedAt: new Date().toISOString(),
    });
  }
}

/**
 * Helper: Load data URL from Firestore with chunking support
 */
async function loadFileDataFromFirestore(type) {
  try {
    const metaDoc = await getDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv`));
    if (!metaDoc.exists()) return null;

    const meta = metaDoc.data();
    if (!meta.chunks || meta.chunks <= 1) {
      return meta.data || null;
    }

    // Assemble chunks
    const chunkPromises = [];
    for (let i = 0; i < meta.chunks; i++) {
      chunkPromises.push(getDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv_chunk_${i}`)));
    }

    const chunkSnaps = await Promise.all(chunkPromises);
    let fullData = '';
    for (const snap of chunkSnaps) {
      if (snap.exists()) {
        fullData += snap.data()?.data || '';
      }
    }

    return fullData || null;
  } catch (err) {
    console.warn(`Failed to load ${type} CV from Firestore:`, err);
    return null;
  }
}

/**
 * Upload CV to Firestore (Completely FREE, no Firebase Storage, no CORS)
 * Converts PDF to Base64, chunks if necessary, and stores in Firestore.
 * 
 * @param {File} file - PDF file to upload
 * @param {string} type - 'regular' or 'ats'
 * @param {function} onProgress - Callback for upload progress (0-100)
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export async function uploadCV(file, type = 'regular', onProgress = null) {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      throw new Error('Only PDF files are allowed');
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      throw new Error('File size must be less than 10MB');
    }

    if (onProgress) onProgress(20);

    // Read PDF as base64
    const dataUrl = await readFileAsDataUrl(file);

    if (onProgress) onProgress(50);

    // Save PDF into Firestore collection
    await saveFileDataToFirestore(type, dataUrl, file.name, file.size);

    if (onProgress) onProgress(80);

    // Create a local blob URL for instant opening/downloading
    const blob = base64ToBlob(dataUrl, 'application/pdf');
    if (blobCache[type]) {
      URL.revokeObjectURL(blobCache[type]);
    }
    const blobUrl = URL.createObjectURL(blob);
    blobCache[type] = blobUrl;

    // Save metadata to Firestore cv/current
    const cvDoc = doc(db, CV_COLLECTION, CV_DOC_ID);
    const existingSnap = await getDoc(cvDoc);
    const existingData = existingSnap.exists() ? existingSnap.data() : {};

    const updateData = {
      ...existingData,
      updatedAt: new Date().toISOString(),
    };

    if (type === 'regular') {
      updateData.url = blobUrl;
      updateData.fileName = file.name;
      updateData.fileSize = file.size;
      updateData.storageType = 'firestore';
    } else {
      updateData.atsUrl = blobUrl;
      updateData.atsFileName = file.name;
      updateData.atsFileSize = file.size;
      updateData.atsStorageType = 'firestore';
    }

    await setDoc(cvDoc, updateData, { merge: true });

    if (onProgress) onProgress(100);

    return { success: true, url: blobUrl };
  } catch (error) {
    console.error('CV upload error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Save direct PDF URL to Firestore (Google Drive, Dropbox, public folder, etc.)
 * @param {string} url - Direct PDF URL
 * @param {string} type - 'regular' or 'ats'
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function saveCVUrl(url, type = 'regular') {
  try {
    if (!url || !url.trim()) {
      throw new Error('Please enter a valid URL');
    }

    const cvDoc = doc(db, CV_COLLECTION, CV_DOC_ID);
    let existingData = {};
    try {
      const snap = await getDoc(cvDoc);
      if (snap.exists()) existingData = snap.data();
    } catch (e) {
      console.warn('Firestore read permission warning:', e);
    }

    const updateData = {
      ...existingData,
      updatedAt: new Date().toISOString(),
    };

    if (type === 'regular') {
      updateData.url = url.trim();
      updateData.fileName = 'Custom_Link_CV.pdf';
      updateData.storageType = 'url';
    } else {
      updateData.atsUrl = url.trim();
      updateData.atsFileName = 'Custom_Link_ATS_CV.pdf';
      updateData.atsStorageType = 'url';
    }

    await setDoc(cvDoc, updateData, { merge: true });
    return { success: true, url: url.trim() };
  } catch (error) {
    console.error('Error saving CV URL:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get current CV metadata from Firestore with local Blob URL resolution
 * @returns {Promise<{url: string, atsUrl: string, fileName: string, atsFileName: string, updatedAt: string} | null>}
 */
export async function getCurrentCV() {
  try {
    const cvDoc = doc(db, CV_COLLECTION, CV_DOC_ID);
    const snapshot = await getDoc(cvDoc);

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();

    // Resolve Regular CV if stored in Firestore
    if (data.storageType === 'firestore' || (!data.url?.startsWith('http') && data.fileName)) {
      if (blobCache.regular) {
        data.url = blobCache.regular;
      } else {
        const fileData = await loadFileDataFromFirestore('regular');
        if (fileData) {
          const blob = base64ToBlob(fileData, 'application/pdf');
          const blobUrl = URL.createObjectURL(blob);
          blobCache.regular = blobUrl;
          data.url = blobUrl;
        }
      }
    }

    // Resolve ATS CV if stored in Firestore
    if (data.atsStorageType === 'firestore' || (!data.atsUrl?.startsWith('http') && data.atsFileName)) {
      if (blobCache.ats) {
        data.atsUrl = blobCache.ats;
      } else {
        const fileData = await loadFileDataFromFirestore('ats');
        if (fileData) {
          const blob = base64ToBlob(fileData, 'application/pdf');
          const blobUrl = URL.createObjectURL(blob);
          blobCache.ats = blobUrl;
          data.atsUrl = blobUrl;
        }
      }
    }

    return data;
  } catch (error) {
    console.warn('Firestore CV fetch note:', error);
    return null;
  }
}

/**
 * Delete CV from Firestore
 * @param {string} type - 'regular' or 'ats'
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function deleteCV(type = 'regular') {
  try {
    // Delete files and chunks from Firestore
    try {
      const metaDoc = await getDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv`));
      if (metaDoc.exists()) {
        const meta = metaDoc.data();
        if (meta.chunks && meta.chunks > 1) {
          for (let i = 0; i < meta.chunks; i++) {
            await deleteDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv_chunk_${i}`));
          }
        }
        await deleteDoc(doc(db, CV_FILES_COLLECTION, `${type}_cv`));
      }
    } catch (e) {
      console.warn('Error deleting CV file doc:', e);
    }

    // Revoke cached blob
    if (blobCache[type]) {
      URL.revokeObjectURL(blobCache[type]);
      blobCache[type] = null;
    }

    // Update metadata
    const cvDoc = doc(db, CV_COLLECTION, CV_DOC_ID);
    const updateData = {
      updatedAt: new Date().toISOString(),
    };

    if (type === 'regular') {
      updateData.url = null;
      updateData.fileName = null;
      updateData.fileSize = null;
      updateData.storageType = null;
    } else {
      updateData.atsUrl = null;
      updateData.atsFileName = null;
      updateData.atsFileSize = null;
      updateData.atsStorageType = null;
    }

    await setDoc(cvDoc, updateData, { merge: true });

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Format file size to human readable format
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
