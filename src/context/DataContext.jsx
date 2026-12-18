import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { loadPortfolioData, savePortfolioData, backupToLocalStorage } from '../utils/firestoreData';
import { onAuthChange } from '../utils/storage';
import defaultData from '../data/defaultData';
import { normalizePortfolioData } from '../data/portfolioItems';

const DataContext = createContext();

const STORAGE_KEY = 'portfolio-data';

// Load from localStorage as fallback
function loadLocalData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return normalizePortfolioData({ ...defaultData, ...parsed });
    }
  } catch (e) {
    console.warn('Failed to load local data:', e);
  }
  return normalizePortfolioData(defaultData);
}

// Save to localStorage as backup
function saveLocalData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save local data:', e);
  }
}

export function DataProvider({ children }) {
  const [data, setData] = useState(() => normalizePortfolioData(defaultData));
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load data on mount
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setLoading(true);
        
        // 1. Load from localStorage immediately so user sees saved data
        const localData = loadLocalData();
        if (mounted) {
          setData(localData);
        }

        // 2. Try to load from Firestore
        const firestoreData = await loadPortfolioData();
        
        if (mounted && firestoreData) {
          const normalized = normalizePortfolioData(firestoreData);
          setData(normalized);
          saveLocalData(normalized);
        }
      } catch (error) {
        console.error('Failed to load data from Firestore:', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  // Listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setIsAuthenticated(!!user);
    });

    return () => unsubscribe();
  }, []);

  // Auto-save to both localStorage and Firestore
  const saveData = useCallback(async (newData) => {
    // Always save to localStorage immediately
    saveLocalData(newData);
    backupToLocalStorage(newData);

    // Dispatch custom event for sync status
    window.dispatchEvent(new CustomEvent('portfolioDataChanged'));

    // Save to Firestore if authenticated
    if (isAuthenticated) {
      try {
        const result = await savePortfolioData(newData);
        if (result.success) {
          console.log('✅ Data saved to Firestore');
          window.dispatchEvent(new CustomEvent('portfolioDataSynced', { detail: { success: true } }));
        } else {
          console.warn('❌ Failed to save to Firestore:', result.error);
          window.dispatchEvent(new CustomEvent('portfolioDataSynced', { detail: { success: false, error: result.error } }));
        }
      } catch (error) {
        console.error('❌ Error saving to Firestore:', error);
        window.dispatchEvent(new CustomEvent('portfolioDataSynced', { detail: { success: false, error: error.message } }));
      }
    } else {
      console.warn('⚠️ Not authenticated - data saved locally only');
      window.dispatchEvent(new CustomEvent('portfolioDataSynced', { detail: { success: false, offline: true } }));
    }
  }, [isAuthenticated]);

  const applyUpdate = useCallback((updater) => {
    setData(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      // Schedule save outside of the current render phase
      queueMicrotask(() => {
        saveData(next);
      });
      return next;
    });
  }, [saveData]);

  const updateData = useCallback((key, value) => {
    applyUpdate(prev => ({ ...prev, [key]: value }));
  }, [applyUpdate]);

  const updateProfile = useCallback((updates) => {
    applyUpdate(prev => ({ ...prev, profile: { ...prev.profile, ...updates } }));
  }, [applyUpdate]);

  const updateStats = useCallback((stats) => {
    applyUpdate(prev => ({ ...prev, stats }));
  }, [applyUpdate]);

  // Skills CRUD
  const updateSkills = useCallback((skills) => {
    applyUpdate(prev => ({ ...prev, skills }));
  }, [applyUpdate]);

  // Projects CRUD
  const addProject = useCallback((project) => {
    applyUpdate(prev => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: Date.now().toString() }]
    }));
  }, [applyUpdate]);

  const updateProject = useCallback((id, updates) => {
    applyUpdate(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...updates } : p),
    }));
  }, [applyUpdate]);

  const deleteProject = useCallback((id) => {
    applyUpdate(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  }, [applyUpdate]);

  // CV Timeline CRUD
  const updateCVTimeline = useCallback((timeline) => {
    applyUpdate(prev => ({ ...prev, cvTimeline: timeline }));
  }, [applyUpdate]);

  // Achievements CRUD
  const addAchievement = useCallback((item) => {
    applyUpdate(prev => ({
      ...prev,
      achievements: [...prev.achievements, { ...item, id: Date.now().toString() }]
    }));
  }, [applyUpdate]);

  const updateAchievement = useCallback((id, updates) => {
    applyUpdate(prev => ({
      ...prev,
      achievements: prev.achievements.map(a => a.id === id ? { ...a, ...updates } : a),
    }));
  }, [applyUpdate]);

  const deleteAchievement = useCallback((id) => {
    applyUpdate(prev => ({
      ...prev,
      achievements: prev.achievements.filter(a => a.id !== id)
    }));
  }, [applyUpdate]);

  // Certifications CRUD
  const addCertification = useCallback((item) => {
    applyUpdate(prev => ({
      ...prev,
      certifications: [...prev.certifications, { ...item, id: Date.now().toString() }]
    }));
  }, [applyUpdate]);

  const updateCertification = useCallback((id, updates) => {
    applyUpdate(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, ...updates } : c),
    }));
  }, [applyUpdate]);

  const deleteCertification = useCallback((id) => {
    applyUpdate(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c.id !== id)
    }));
  }, [applyUpdate]);

  // Sections management
  const updateSections = useCallback((sections) => {
    applyUpdate(prev => ({ ...prev, sections }));
  }, [applyUpdate]);

  // Texts management
  const updateTexts = useCallback((section, updates) => {
    applyUpdate(prev => ({
      ...prev,
      texts: {
        ...prev.texts,
        [section]: { ...prev.texts?.[section], ...updates },
      },
    }));
  }, [applyUpdate]);

  const updateAllTexts = useCallback((texts) => {
    applyUpdate(prev => ({ ...prev, texts }));
  }, [applyUpdate]);

  // Export / Import
  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importData = useCallback((jsonString) => {
    try {
      const imported = JSON.parse(jsonString);
      const merged = { ...defaultData, ...imported };
      setData(merged);
      saveData(merged);
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }, [saveData]);

  const resetData = useCallback(() => {
    setData(defaultData);
    saveData(defaultData);
  }, [saveData]);

  // Manual sync function
  const syncToFirestore = useCallback(async () => {
    if (!isAuthenticated) {
      throw new Error('Must be authenticated to sync');
    }

    const result = await savePortfolioData(data);
    if (!result.success) {
      throw new Error(result.error);
    }
    
    return result;
  }, [data, isAuthenticated]);

  // Reload data from Firestore
  const reloadFromFirestore = useCallback(async () => {
    setLoading(true);
    try {
      const firestoreData = await loadPortfolioData();
      if (firestoreData) {
        setData(firestoreData);
        saveLocalData(firestoreData);
        return { success: true };
      } else {
        return { success: false, error: 'No remote data found in Firestore' };
      }
    } catch (error) {
      console.error('Failed to reload from Firestore:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <DataContext.Provider value={{
      data,
      loading,
      isAuthenticated,
      updateData,
      updateProfile,
      updateStats,
      updateSkills,
      addProject,
      updateProject,
      deleteProject,
      updateCVTimeline,
      addAchievement,
      updateAchievement,
      deleteAchievement,
      addCertification,
      updateCertification,
      deleteCertification,
      updateSections,
      updateTexts,
      updateAllTexts,
      exportData,
      importData,
      resetData,
      syncToFirestore,
      reloadFromFirestore,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}

export default DataContext;
