import { db, auth } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { requireAuth } from './storage';
import defaultData from '../data/defaultData';
import { extractAndSaveAllImages, resolveAllImages } from './imageStore';

const PORTFOLIO_DOC = 'portfolioData/current';

/**
 * Save portfolio data to Firestore
 * Automatically extracts large base64 images into their own documents in `portfolioImages`
 * Keeping the main document lightweight (<10KB) so you can upload hundreds of images without hitting the 1MB limit.
 * 
 * @param {object} data - Portfolio data to save
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function savePortfolioData(data) {
  try {
    requireAuth(); // Only authenticated users can save

    // 1. Extract and store all base64 images into individual portfolioImages documents
    const cleanData = await extractAndSaveAllImages(data);
    
    // 2. Save the lightweight data into portfolioData/current
    const docRef = doc(db, 'portfolioData', 'current');
    await setDoc(docRef, {
      ...cleanData,
      updatedAt: new Date().toISOString(),
      updatedBy: 'admin'
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to save portfolio data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Load portfolio data from Firestore
 * Resolves all `firestore-img://...` image references back into data URIs (using IndexedDB cache)
 * @returns {Promise<object>} Portfolio data or default data if not found
 */
export async function loadPortfolioData() {
  try {
    const docRef = doc(db, 'portfolioData', 'current');
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      // Remove metadata fields
      const { updatedAt, updatedBy, ...portfolioData } = data;
      
      // Merge with default data to ensure all required fields exist
      const merged = mergeWithDefaults(portfolioData);

      // Resolve all image references into renderable data URIs
      return await resolveAllImages(merged);
    } else {
      // No data found in Firestore
      return null;
    }
  } catch (error) {
    console.error('Failed to load portfolio data from Firestore:', error);
    return null;
  }
}

/**
 * Merge loaded data with default data to ensure all fields exist
 * @param {object} loadedData 
 * @returns {object} Complete portfolio data
 */
function mergeWithDefaults(loadedData) {
  return {
    ...defaultData,
    ...loadedData,
    profile: {
      ...defaultData.profile,
      ...(loadedData.profile || {}),
      social: {
        ...defaultData.profile.social,
        ...(loadedData.profile?.social || {})
      },
      location: {
        ...defaultData.profile.location,
        ...(loadedData.profile?.location || {})
      }
    },
    skills: {
      ...defaultData.skills,
      ...(loadedData.skills || {})
    },
    sections: loadedData.sections || defaultData.sections,
    projects: loadedData.projects || defaultData.projects,
    achievements: loadedData.achievements || defaultData.achievements,
    certifications: loadedData.certifications || defaultData.certifications,
    cvTimeline: loadedData.cvTimeline || defaultData.cvTimeline,
    stats: loadedData.stats || defaultData.stats
  };
}

/**
 * Backup current data to localStorage
 * @param {object} data 
 */
export function backupToLocalStorage(data) {
  try {
    localStorage.setItem('portfolio-data-backup', JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to backup to localStorage:', error);
  }
}

/**
 * Restore data from localStorage backup
 * @returns {object|null} Backup data or null if not found
 */
export async function restoreFromLocalStorage() {
  try {
    const backup = localStorage.getItem('portfolio-data-backup');
    if (!backup) return null;
    const parsed = JSON.parse(backup);
    return await resolveAllImages(parsed);
  } catch (error) {
    console.warn('Failed to restore from localStorage:', error);
    return null;
  }
}

/**
 * Sync local changes to Firestore (auto-save)
 * @param {object} data - Portfolio data to sync
 * @returns {Promise<boolean>} Success status
 */
export async function syncToFirestore(data) {
  try {
    // Only sync if user is authenticated
    if (!auth.currentUser) {
      console.warn('User not authenticated, skipping Firestore sync');
      return false;
    }

    const result = await savePortfolioData(data);
    if (result.success) {
      console.log('Portfolio data synced to Firestore successfully');
      return true;
    } else {
      console.error('Failed to sync to Firestore:', result.error);
      return false;
    }
  } catch (error) {
    console.error('Sync to Firestore failed:', error);
    return false;
  }
}