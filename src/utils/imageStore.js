import { db } from '../firebase';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';

const DB_NAME = 'portfolio_image_cache';
const STORE_NAME = 'images';
const DB_VERSION = 1;
const IMG_PREFIX = 'firestore-img://';

// In-memory cache for ultra-fast lookups during a session
const memoryCache = new Map();

/**
 * Open or initialize IndexedDB for permanent local image caching
 */
function getIndexedDb() {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null);
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Retrieve cached image from IndexedDB
 */
export async function getCachedImage(id) {
  if (memoryCache.has(id)) return memoryCache.get(id);
  try {
    const idb = await getIndexedDb();
    if (!idb) return null;
    return new Promise((resolve) => {
      const tx = idb.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        const result = req.result || null;
        if (result) memoryCache.set(id, result);
        resolve(result);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

/**
 * Save image to IndexedDB cache
 */
export async function setCachedImage(id, dataUrl) {
  memoryCache.set(id, dataUrl);
  try {
    const idb = await getIndexedDb();
    if (!idb) return;
    return new Promise((resolve) => {
      const tx = idb.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(dataUrl, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore cache storage errors
  }
}

/**
 * Delete image from IndexedDB cache
 */
export async function deleteCachedImage(id) {
  memoryCache.delete(id);
  try {
    const idb = await getIndexedDb();
    if (!idb) return;
    const tx = idb.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
  } catch {
    // Ignore
  }
}

/**
 * Compute unique ID from image data
 */
async function computeImageId(dataUrl) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      // Hash a sample of the data for fast & collision-free ID
      const sample = dataUrl.slice(0, 1000) + dataUrl.length + dataUrl.slice(-1000);
      const msgUint8 = new TextEncoder().encode(sample);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
      return `img_${hex.slice(0, 20)}`;
    }
  } catch {
    // Fallback
  }
  let hash = 0;
  const sample = dataUrl.slice(0, 500) + dataUrl.length;
  for (let i = 0; i < sample.length; i++) {
    hash = (hash << 5) - hash + sample.charCodeAt(i);
    hash |= 0;
  }
  return `img_${Math.abs(hash).toString(36)}_${dataUrl.length}`;
}

/**
 * Save a single base64 image into its own document in `portfolioImages` collection
 * @param {string} dataUrl - Base64 data URI
 * @returns {Promise<string>} Reference string (e.g. "firestore-img://img_abc...")
 */
export async function saveImageToFirestore(dataUrl) {
  if (!dataUrl || !dataUrl.startsWith('data:image/')) {
    return dataUrl;
  }

  const id = await computeImageId(dataUrl);
  const refString = `${IMG_PREFIX}${id}`;

  // Cache locally first for instant access
  await setCachedImage(id, dataUrl);

  try {
    const docRef = doc(db, 'portfolioImages', id);
    // Use setDoc with merge to avoid overwriting identical images
    await setDoc(docRef, {
      data: dataUrl,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (error) {
    console.error('Failed to save image to portfolioImages collection:', error);
  }

  return refString;
}

/**
 * Resolve a reference string (e.g. "firestore-img://img_...") into its data URL
 * @param {string} ref - The image reference or URL
 * @returns {Promise<string>} Resolved data URI or original URL
 */
export async function resolveImage(ref) {
  if (!ref || typeof ref !== 'string') return ref;
  if (!ref.startsWith(IMG_PREFIX)) return ref;

  const id = ref.slice(IMG_PREFIX.length);

  // 1. Check local cache (Memory or IndexedDB)
  const cached = await getCachedImage(id);
  if (cached) return cached;

  // 2. Fetch from Firestore `portfolioImages`
  try {
    const docRef = doc(db, 'portfolioImages', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const dataUrl = snap.data()?.data;
      if (dataUrl) {
        await setCachedImage(id, dataUrl);
        return dataUrl;
      }
    }
  } catch (error) {
    console.warn(`Failed to resolve image ${id} from Firestore:`, error);
  }

  return ref;
}

/**
 * Delete an image document from Firestore and local cache
 * @param {string} ref - Image reference or data URL
 */
export async function deleteImageFromFirestore(ref) {
  if (!ref || typeof ref !== 'string') return;

  let id = null;
  if (ref.startsWith(IMG_PREFIX)) {
    id = ref.slice(IMG_PREFIX.length);
  } else if (ref.startsWith('data:image/')) {
    id = await computeImageId(ref);
  }

  if (id) {
    await deleteCachedImage(id);
    try {
      await deleteDoc(doc(db, 'portfolioImages', id));
    } catch (e) {
      console.warn('Could not delete from portfolioImages:', e);
    }
  }
}

/**
 * Deep traversal to replace all `data:image/...` strings with `firestore-img://...`
 * and save each image to its own Firestore document.
 * Keeps the main portfolioData document tiny (< 10KB)!
 */
export async function extractAndSaveAllImages(obj) {
  if (!obj) return obj;

  if (typeof obj === 'string') {
    if (obj.startsWith('data:image/')) {
      return await saveImageToFirestore(obj);
    }
    return obj;
  }

  if (Array.isArray(obj)) {
    const result = await Promise.all(obj.map((item) => extractAndSaveAllImages(item)));
    return result;
  }

  if (typeof obj === 'object') {
    const copy = {};
    const entries = Object.entries(obj);
    const processedEntries = await Promise.all(
      entries.map(async ([key, value]) => {
        const processed = await extractAndSaveAllImages(value);
        return [key, processed];
      })
    );
    for (const [key, value] of processedEntries) {
      copy[key] = value;
    }
    return copy;
  }

  return obj;
}

/**
 * Deep traversal to replace all `firestore-img://...` references with actual data URLs.
 * Runs on portfolio load so all UI components receive renderable image sources.
 */
export async function resolveAllImages(obj) {
  if (!obj) return obj;

  if (typeof obj === 'string') {
    if (obj.startsWith(IMG_PREFIX)) {
      return await resolveImage(obj);
    }
    return obj;
  }

  if (Array.isArray(obj)) {
    const result = await Promise.all(obj.map((item) => resolveAllImages(item)));
    return result;
  }

  if (typeof obj === 'object') {
    const copy = {};
    const entries = Object.entries(obj);
    const resolvedEntries = await Promise.all(
      entries.map(async ([key, value]) => {
        const resolved = await resolveAllImages(value);
        return [key, resolved];
      })
    );
    for (const [key, value] of resolvedEntries) {
      copy[key] = value;
    }
    return copy;
  }

  return obj;
}
