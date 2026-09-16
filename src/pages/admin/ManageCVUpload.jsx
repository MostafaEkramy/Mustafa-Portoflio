import { useState, useEffect } from 'react';
import { uploadCV, saveCVUrl, getCurrentCV, deleteCV, formatFileSize } from '../../utils/cvManagement';
import { 
  HiOutlineCloudArrowUp, 
  HiOutlineDocumentText, 
  HiOutlineCheckCircle, 
  HiOutlineXCircle,
  HiOutlineTrash,
  HiOutlineEye,
  HiOutlineArrowLeft,
  HiOutlineLink
} from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import { useConfirm } from '../../components/ui/ConfirmDialog';

export default function ManageCVUpload() {
  const confirm = useConfirm();
  // Regular CV State
  const [regularFile, setRegularFile] = useState(null);
  const [regularUrlInput, setRegularUrlInput] = useState('');
  const [regularUploading, setRegularUploading] = useState(false);
  const [regularProgress, setRegularProgress] = useState(0);
  const [regularMessage, setRegularMessage] = useState(null);

  // ATS CV State
  const [atsFile, setAtsFile] = useState(null);
  const [atsUrlInput, setAtsUrlInput] = useState('');
  const [atsUploading, setAtsUploading] = useState(false);
  const [atsProgress, setAtsProgress] = useState(0);
  const [atsMessage, setAtsMessage] = useState(null);

  // Current CV Data
  const [currentCV, setCurrentCV] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCurrentCV(true);
  }, []);

  const loadCurrentCV = async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    const cv = await getCurrentCV();
    setCurrentCV(cv);
    if (showSpinner) setLoading(false);
  };

  // Handle Regular CV
  const handleRegularFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setRegularMessage({ type: 'error', text: 'Please select a PDF file' });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setRegularMessage({ type: 'error', text: 'File size must be less than 10MB' });
        return;
      }
      setRegularFile(file);
      setRegularMessage(null);
    }
  };

  const handleRegularUpload = async () => {
    if (!regularFile) return;

    setRegularUploading(true);
    setRegularProgress(0);
    setRegularMessage(null);

    const result = await uploadCV(regularFile, 'regular', (progress) => {
      setRegularProgress(progress);
    });

    setRegularUploading(false);

    if (result.success) {
      setRegularMessage({ type: 'success', text: 'Regular CV uploaded successfully!' });
      setRegularFile(null);
      const input = document.getElementById('regular-cv-input');
      if (input) input.value = '';
      await loadCurrentCV(false);
    } else {
      setRegularMessage({ type: 'error', text: result.error || 'Upload failed. Tip: You can also paste a direct PDF URL below!' });
    }
  };

  const handleSaveRegularUrl = async () => {
    if (!regularUrlInput.trim()) return;
    const res = await saveCVUrl(regularUrlInput, 'regular');
    if (res.success) {
      setRegularMessage({ type: 'success', text: 'Regular CV Link saved successfully!' });
      setRegularUrlInput('');
      await loadCurrentCV();
    } else {
      setRegularMessage({ type: 'error', text: res.error || 'Save failed' });
    }
  };

  const handleRegularDelete = async () => {
    const ok = await confirm('Are you sure you want to delete the Regular CV?', {
      title: 'Delete Regular CV',
      confirmText: 'Delete',
      type: 'danger',
    });
    if (!ok) return;

    const result = await deleteCV('regular');
    if (result.success) {
      setRegularMessage({ type: 'success', text: 'Regular CV deleted successfully!' });
      await loadCurrentCV();
    } else {
      setRegularMessage({ type: 'error', text: result.error || 'Delete failed' });
    }
  };

  // Handle ATS CV
  const handleAtsFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setAtsMessage({ type: 'error', text: 'Please select a PDF file' });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setAtsMessage({ type: 'error', text: 'File size must be less than 10MB' });
        return;
      }
      setAtsFile(file);
      setAtsMessage(null);
    }
  };

  const handleAtsUpload = async () => {
    if (!atsFile) return;

    setAtsUploading(true);
    setAtsProgress(0);
    setAtsMessage(null);

    const result = await uploadCV(atsFile, 'ats', (progress) => {
      setAtsProgress(progress);
    });

    setAtsUploading(false);

    if (result.success) {
      setAtsMessage({ type: 'success', text: 'ATS-friendly CV uploaded successfully!' });
      setAtsFile(null);
      const input = document.getElementById('ats-cv-input');
      if (input) input.value = '';
      await loadCurrentCV(false);
    } else {
      setAtsMessage({ type: 'error', text: result.error || 'Upload failed. Tip: You can also paste a direct PDF URL below!' });
    }
  };

  const handleSaveAtsUrl = async () => {
    if (!atsUrlInput.trim()) return;
    const res = await saveCVUrl(atsUrlInput, 'ats');
    if (res.success) {
      setAtsMessage({ type: 'success', text: 'ATS CV Link saved successfully!' });
      setAtsUrlInput('');
      await loadCurrentCV();
    } else {
      setAtsMessage({ type: 'error', text: res.error || 'Save failed' });
    }
  };

  const handleAtsDelete = async () => {
    const ok = await confirm('Are you sure you want to delete the ATS-friendly CV?', {
      title: 'Delete ATS CV',
      confirmText: 'Delete',
      type: 'danger',
    });
    if (!ok) return;

    const result = await deleteCV('ats');
    if (result.success) {
      setAtsMessage({ type: 'success', text: 'ATS-friendly CV deleted successfully!' });
      await loadCurrentCV();
    } else {
      setAtsMessage({ type: 'error', text: result.error || 'Delete failed' });
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <a href="/admin/cv">CV</a>
            <span>/</span>
            <span>Upload</span>
          </div>
          <h2>CV Files Management</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Upload and manage Regular & ATS-friendly CV PDF files
          </p>
        </div>
        <Link to="/admin/cv" className="btn-admin-reset" style={{ textDecoration: 'none' }}>
          <HiOutlineArrowLeft />
          Back to CV Timeline
        </Link>
      </div>

      {loading ? (
        <div className="admin-spinner" />
      ) : (
        <>
          {/* Regular CV Section */}
          <div className="admin-card">
            <h3>
              <HiOutlineDocumentText style={{ verticalAlign: 'middle', marginRight: '8px' }} />
              Regular CV
            </h3>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-lg)' }}>
              Upload your standard CV that will be downloadable from the portfolio
            </p>

            {regularMessage && (
              <div className={`admin-message ${regularMessage.type}`}>
                {regularMessage.type === 'success' ? <HiOutlineCheckCircle size={20} /> : <HiOutlineXCircle size={20} />}
                {regularMessage.text}
              </div>
            )}

            {currentCV?.url && (
              <div style={{ 
                background: 'rgba(0, 201, 167, 0.08)', 
                border: '1px solid rgba(0, 201, 167, 0.3)', 
                borderRadius: 'var(--radius-md)', 
                padding: 'var(--space-lg)', 
                marginBottom: 'var(--space-lg)' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                  <div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: '#00C9A7', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                      Current CV
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {currentCV.fileName || 'resume.pdf'}
                    </div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                      {formatFileSize(currentCV.fileSize)} • Updated {new Date(currentCV.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <a 
                      href={currentCV.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-admin-reset" 
                      style={{ textDecoration: 'none' }}
                    >
                      <HiOutlineEye />
                      View
                    </a>
                    <button 
                      className="btn-admin-reset" 
                      onClick={handleRegularDelete}
                      style={{ color: '#ff6b6b', borderColor: 'rgba(255, 107, 107, 0.3)' }}
                    >
                      <HiOutlineTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="admin-form-group">
              <label>Select PDF File (Max 10MB)</label>
              <input 
                id="regular-cv-input"
                type="file" 
                accept=".pdf" 
                onChange={handleRegularFileSelect}
                disabled={regularUploading}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#0A1512',
                  border: '1.5px dashed rgba(26, 48, 44, 0.6)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer'
                }}
              />
            </div>

            {regularFile && (
              <div style={{ 
                marginTop: 'var(--space-md)', 
                marginBottom: 'var(--space-md)', 
                padding: 'var(--space-md)', 
                background: 'rgba(7, 13, 13, 0.6)', 
                borderRadius: 'var(--radius-sm)' 
              }}>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)' }}>
                  Selected: <strong>{regularFile.name}</strong> ({formatFileSize(regularFile.size)})
                </div>
              </div>
            )}

            {regularUploading && (
              <div style={{ marginBottom: 'var(--space-md)' }}>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Uploading... {regularProgress}%
                </div>
                <div style={{ 
                  width: '100%', 
                  height: '8px', 
                  background: 'rgba(26, 48, 44, 0.5)', 
                  borderRadius: '4px', 
                  overflow: 'hidden' 
                }}>
                  <div style={{ 
                    width: `${regularProgress}%`, 
                    height: '100%', 
                    background: 'linear-gradient(90deg, #00A98F, #00C9A7)', 
                    transition: 'width 0.3s ease' 
                  }} />
                </div>
              </div>
            )}

            <button 
              className="btn-admin-save" 
              onClick={handleRegularUpload}
              disabled={!regularFile || regularUploading}
              style={{ opacity: !regularFile || regularUploading ? 0.5 : 1, marginBottom: 'var(--space-lg)' }}
            >
              <HiOutlineCloudArrowUp />
              {regularUploading ? `Uploading ${regularProgress}%...` : currentCV?.url ? 'Replace CV via Upload' : 'Upload CV File'}
            </button>

            <div style={{ borderTop: '1px border rgba(255,255,255,0.08)', paddingTop: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <label style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                OR Save Direct PDF Link (Google Drive / Dropbox / Local File)
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="url"
                  placeholder="https://.../cv.pdf or /cv/regular_cv.pdf"
                  value={regularUrlInput}
                  onChange={(e) => setRegularUrlInput(e.target.value)}
                  className="admin-input"
                  style={{ flex: 1 }}
                />
                <button
                  className="btn-admin-save"
                  onClick={handleSaveRegularUrl}
                  disabled={!regularUrlInput.trim()}
                  style={{ opacity: !regularUrlInput.trim() ? 0.5 : 1, whiteSpace: 'nowrap' }}
                >
                  <HiOutlineLink /> Save Link
                </button>
              </div>
            </div>
          </div>

          {/* ATS-Friendly CV Section */}
          <div className="admin-card">
            <h3>
              <HiOutlineDocumentText style={{ verticalAlign: 'middle', marginRight: '8px' }} />
              ATS-Friendly CV
            </h3>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-lg)' }}>
              Upload an ATS-optimized version of your CV for recruiters
            </p>

            {atsMessage && (
              <div className={`admin-message ${atsMessage.type}`}>
                {atsMessage.type === 'success' ? <HiOutlineCheckCircle size={20} /> : <HiOutlineXCircle size={20} />}
                {atsMessage.text}
              </div>
            )}

            {currentCV?.atsUrl && (
              <div style={{ 
                background: 'rgba(0, 201, 167, 0.08)', 
                border: '1px solid rgba(0, 201, 167, 0.3)', 
                borderRadius: 'var(--radius-md)', 
                padding: 'var(--space-lg)', 
                marginBottom: 'var(--space-lg)' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                  <div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: '#00C9A7', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                      Current ATS CV
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {currentCV.atsFileName || 'resume_ats.pdf'}
                    </div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                      {formatFileSize(currentCV.atsFileSize)} • Updated {new Date(currentCV.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <a 
                      href={currentCV.atsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-admin-reset" 
                      style={{ textDecoration: 'none' }}
                    >
                      <HiOutlineEye />
                      View
                    </a>
                    <button 
                      className="btn-admin-reset" 
                      onClick={handleAtsDelete}
                      style={{ color: '#ff6b6b', borderColor: 'rgba(255, 107, 107, 0.3)' }}
                    >
                      <HiOutlineTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="admin-form-group">
              <label>Select PDF File (Max 10MB)</label>
              <input 
                id="ats-cv-input"
                type="file" 
                accept=".pdf" 
                onChange={handleAtsFileSelect}
                disabled={atsUploading}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#0A1512',
                  border: '1.5px dashed rgba(26, 48, 44, 0.6)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer'
                }}
              />
            </div>

            {atsFile && (
              <div style={{ 
                marginTop: 'var(--space-md)', 
                marginBottom: 'var(--space-md)', 
                padding: 'var(--space-md)', 
                background: 'rgba(7, 13, 13, 0.6)', 
                borderRadius: 'var(--radius-sm)' 
              }}>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)' }}>
                  Selected: <strong>{atsFile.name}</strong> ({formatFileSize(atsFile.size)})
                </div>
              </div>
            )}

            {atsUploading && (
              <div style={{ marginBottom: 'var(--space-md)' }}>
                <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Uploading... {atsProgress}%
                </div>
                <div style={{ 
                  width: '100%', 
                  height: '8px', 
                  background: 'rgba(26, 48, 44, 0.5)', 
                  borderRadius: '4px', 
                  overflow: 'hidden' 
                }}>
                  <div style={{ 
                    width: `${atsProgress}%`, 
                    height: '100%', 
                    background: 'linear-gradient(90deg, #00A98F, #00C9A7)', 
                    transition: 'width 0.3s ease' 
                  }} />
                </div>
              </div>
            )}

            <button 
              className="btn-admin-save" 
              onClick={handleAtsUpload}
              disabled={!atsFile || atsUploading}
              style={{ opacity: !atsFile || atsUploading ? 0.5 : 1, marginBottom: 'var(--space-lg)' }}
            >
              <HiOutlineCloudArrowUp />
              {atsUploading ? `Uploading ${atsProgress}%...` : currentCV?.atsUrl ? 'Replace ATS CV via Upload' : 'Upload ATS CV File'}
            </button>

            <div style={{ borderTop: '1px border rgba(255,255,255,0.08)', paddingTop: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <label style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                OR Save Direct ATS PDF Link (Google Drive / Dropbox / Local File)
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="url"
                  placeholder="https://.../ats_cv.pdf or /cv/ats_cv.pdf"
                  value={atsUrlInput}
                  onChange={(e) => setAtsUrlInput(e.target.value)}
                  className="admin-input"
                  style={{ flex: 1 }}
                />
                <button
                  className="btn-admin-save"
                  onClick={handleSaveAtsUrl}
                  disabled={!atsUrlInput.trim()}
                  style={{ opacity: !atsUrlInput.trim() ? 0.5 : 1, whiteSpace: 'nowrap' }}
                >
                  <HiOutlineLink /> Save Link
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
