import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { HiOutlinePhoto, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi2';
import { useConfirm } from '../../components/ui/ConfirmDialog';
import ImageUploader from '../../components/admin/ImageUploader';

export default function ManageProjects() {
  const { t, localize } = useLanguage();
  const { data, addProject, updateProject, deleteProject } = useData();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);
  const [newImageUrl, setNewImageUrl] = useState('');
  const confirm = useConfirm();

  const emptyProject = {
    title: { en: '', ar: '' },
    description: { en: '', ar: '' },
    category: '',
    technologies: [],
    github: '',
    liveDemo: '',
    linkedin: '',
    image: '',
    images: [],
    featured: false,
  };

  const startEdit = (project) => {
    setEditing(project.id);
    const images = project.images?.length ? project.images : (project.image ? [project.image] : []);
    setForm({ ...project, images });
    setNewImageUrl('');
  };

  const startNew = () => {
    setEditing('new');
    setForm({ ...emptyProject });
    setNewImageUrl('');
  };

  const handleSave = () => {
    const images = (form.images || []).map(img => img.trim()).filter(Boolean);
    const mainImage = images[0] || form.image || '';
    const finalForm = { ...form, images, image: mainImage };

    if (editing === 'new') {
      addProject(finalForm);
    } else {
      updateProject(editing, finalForm);
    }
    setEditing(null);
    setForm(null);
    setNewImageUrl('');
  };

  const handleDelete = async (id) => {
    const ok = await confirm('Are you sure you want to delete this project? This action cannot be undone.', {
      title: 'Delete Project',
      confirmText: 'Delete',
      type: 'danger',
    });
    if (ok) {
      deleteProject(id);
    }
  };

  const handleTechChange = (value) => {
    setForm(prev => ({ ...prev, technologies: value.split(',').map(t => t.trim()).filter(Boolean) }));
  };

  const handleAddSingleImage = (e) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;
    setForm(prev => ({
      ...prev,
      images: [...(prev.images || []), newImageUrl.trim()]
    }));
    setNewImageUrl('');
  };

  const handleRemoveImage = (index) => {
    setForm(prev => ({ ...prev, images: (prev.images || []).filter((_, i) => i !== index) }));
  };

  if (editing !== null && form) {
    return (
      <div>
        <h2 style={{ marginBottom: 'var(--space-xl)' }}>
          {editing === 'new' ? t('admin.add') : t('admin.edit')} Project
        </h2>

        <div className="admin-card">
          <h3>Title</h3>
          <div className="admin-form-group">
            <label>English</label>
            <input className="admin-input" value={form.title?.en || ''} onChange={(e) => setForm({ ...form, title: { ...form.title, en: e.target.value } })} />
          </div>
          <div className="admin-form-group">
            <label>Arabic</label>
            <input className="admin-input" value={form.title?.ar || ''} onChange={(e) => setForm({ ...form, title: { ...form.title, ar: e.target.value } })} />
          </div>
        </div>

        <div className="admin-card">
          <h3>Description</h3>
          <div className="admin-form-group">
            <label>English</label>
            <textarea className="admin-textarea" value={form.description?.en || ''} onChange={(e) => setForm({ ...form, description: { ...form.description, en: e.target.value } })} />
          </div>
          <div className="admin-form-group">
            <label>Arabic</label>
            <textarea className="admin-textarea" value={form.description?.ar || ''} onChange={(e) => setForm({ ...form, description: { ...form.description, ar: e.target.value } })} />
          </div>
        </div>

        {/* Images Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: 'var(--space-md)' }}>
            <HiOutlinePhoto style={{ fontSize: '1.4rem', color: 'var(--teal-accent)' }} />
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>Images</h3>
          </div>

          <ImageUploader
            folder={`projects/${form.id || 'new'}`}
            currentImages={form.images || []}
            onUpload={(url) => setForm(prev => ({ ...prev, images: [...(prev.images || []), url] }))}
            onDelete={(url) => setForm(prev => ({ ...prev, images: (prev.images || []).filter(img => img !== url) }))}
            multiple
            label="Project Screenshots"
          />
        </div>

        <div className="admin-card">
          <h3>Details</h3>
          <div className="admin-form-group">
            <label>Category</label>
            <input className="admin-input" value={form.category || ''} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div className="admin-form-group">
            <label>Technologies (comma separated)</label>
            <input className="admin-input" value={(form.technologies || []).join(', ')} onChange={(e) => handleTechChange(e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>GitHub URL</label>
            <input className="admin-input" value={form.github || ''} onChange={(e) => setForm({ ...form, github: e.target.value })} />
          </div>
          <div className="admin-form-group">
            <label>Live Demo URL</label>
            <input className="admin-input" value={form.liveDemo || ''} onChange={(e) => setForm({ ...form, liveDemo: e.target.value })} />
          </div>
          <div className="admin-form-group">
            <label>LinkedIn Post / Project URL</label>
            <input className="admin-input" value={form.linkedin || ''} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} placeholder="https://linkedin.com/in/... or post link" />
          </div>
          <div className="admin-form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" checked={form.featured || false} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              Featured Project
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
          <button className="btn btn-primary" onClick={handleSave}>{t('admin.save')}</button>
          <button className="btn btn-ghost" onClick={() => { setEditing(null); setForm(null); }}>{t('admin.cancel')}</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <h2>{t('admin.manageProjects')}</h2>
        <button className="btn btn-primary" onClick={startNew}>{t('admin.add')}</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {data.projects.map(project => {
          const imgCount = (project.images?.length) || (project.image ? 1 : 0);
          return (
            <div key={project.id} className="admin-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ marginBottom: '4px' }}>{localize(project.title)}</h4>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)' }}>
                  {project.category} • {(project.technologies || []).join(', ')} {imgCount > 0 && `• 📷 ${imgCount} images`}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-sm)', flexShrink: 0 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => startEdit(project)}>{t('admin.edit')}</button>
                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }} onClick={() => handleDelete(project.id)}>{t('admin.delete')}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
