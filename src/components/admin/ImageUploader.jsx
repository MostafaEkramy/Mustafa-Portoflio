import { useState, useRef } from 'react';
import { uploadImage, deleteImage } from '../../utils/imageUpload';
import { HiOutlineCloudArrowUp, HiOutlineLink, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi2';
import './ImageUploader.css';

/**
 * Reusable image uploader component supporting both File Upload & URL input
 * @param {string} folder - Firebase Storage folder
 * @param {string} currentImage - Current image URL (for single mode)
 * @param {string[]} currentImages - Current image URLs (for multiple mode)
 * @param {function} onUpload - Callback when image is added (url) => void
 * @param {function} onDelete - Callback when image is deleted (url) => void
 * @param {boolean} multiple - Allow multiple images
 * @param {string} label - Label text
 */
export default function ImageUploader({
  folder = 'general',
  currentImage = '',
  currentImages = [],
  onUpload,
  onDelete,
  multiple = false,
  label = 'Image',
}) {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'url'
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const images = multiple ? currentImages : (currentImage ? [currentImage] : []);

  const handleFiles = async (files) => {
    const fileList = Array.from(files).filter(f => f.type.startsWith('image/'));
    if (fileList.length === 0) {
      setError('Please select a valid image file (JPG, PNG, WebP, GIF)');
      return;
    }

    setError('');
    setUploading(true);

    for (const file of fileList) {
      setProgress(0);
      const result = await uploadImage(file, folder, (p) => setProgress(p));

      if (result.success) {
        onUpload(result.url);
      } else {
        setError(result.error || 'Failed to upload image');
      }

      if (!multiple) break;
    }

    setUploading(false);
    setProgress(0);

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError('Please enter a valid image URL');
      return;
    }
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('/')) {
      setError('URL must start with http://, https://, or /');
      return;
    }

    setError('');
    onUpload(trimmed);
    setUrlInput('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleDelete = async (url) => {
    await deleteImage(url);
    onDelete(url);
  };

  return (
    <div className="img-uploader">
      <div className="img-uploader-header">
        <label className="img-uploader-label">{label}</label>

        {/* Method Switcher Tabs */}
        <div className="img-mode-tabs">
          <button
            type="button"
            className={`img-mode-tab ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => { setActiveTab('upload'); setError(''); }}
          >
            <HiOutlineCloudArrowUp />
            <span>Upload File</span>
          </button>
          <button
            type="button"
            className={`img-mode-tab ${activeTab === 'url' ? 'active' : ''}`}
            onClick={() => { setActiveTab('url'); setError(''); }}
          >
            <HiOutlineLink />
            <span>Image URL</span>
          </button>
        </div>
      </div>

      {/* Tab 1: File Dropzone */}
      {activeTab === 'upload' && (
        <div
          className={`img-dropzone ${dragOver ? 'drag-over' : ''} ${uploading ? 'uploading' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !uploading && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple={multiple}
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />

          {uploading ? (
            <div className="img-upload-progress">
              <div className="img-progress-bar">
                <div className="img-progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="img-progress-text">{progress}% Uploading...</span>
            </div>
          ) : (
            <>
              <HiOutlineCloudArrowUp className="img-dropzone-icon" />
              <span className="img-dropzone-text">
                Drop image here or <strong>click to browse</strong>
              </span>
              <span className="img-dropzone-hint">JPG, PNG, WebP, GIF • Max 5MB</span>
            </>
          )}
        </div>
      )}

      {/* Tab 2: URL Input */}
      {activeTab === 'url' && (
        <form onSubmit={handleUrlSubmit} className="img-url-form">
          <input
            type="url"
            className="admin-input img-url-input"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste image URL (e.g. https://i.postimg.cc/...)"
          />
          <button type="submit" className="btn btn-primary img-url-btn" title="Add Image URL">
            <HiOutlinePlus />
            <span>Add</span>
          </button>
        </form>
      )}

      {error && <p className="img-upload-error">{error}</p>}

      {/* Preview Grid */}
      {images.length > 0 && (
        <div className={`img-preview-grid ${multiple ? 'multi' : 'single'}`}>
          {images.map((url, idx) => (
            <div key={idx} className="img-preview-item">
              <img src={url} alt={`Upload ${idx + 1}`} />
              {multiple && idx === 0 && <span className="img-badge-main">★ Main</span>}
              <button
                type="button"
                className="img-preview-delete"
                onClick={(e) => { e.stopPropagation(); handleDelete(url); }}
                title="Delete image"
              >
                <HiOutlineTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
