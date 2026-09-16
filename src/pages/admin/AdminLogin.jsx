import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { login, onAuthChange } from '../../utils/storage';
import { HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import './AdminLogin.css';

export default function AdminLogin() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      if (user) {
        navigate('/admin/dashboard', { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(form.email, form.password);

    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      let msg = 'Failed to sign in. Please check your credentials.';
      if (result.code === 'auth/invalid-credential' || result.code === 'auth/wrong-password' || result.code === 'auth/user-not-found') {
        msg = 'Invalid email or password. Make sure the user exists in Firebase Console.';
      } else if (result.code === 'auth/operation-not-allowed') {
        msg = 'Email/Password sign-in is disabled in Firebase Console (Authentication > Sign-in method).';
      } else if (result.code === 'auth/too-many-requests') {
        msg = 'Access temporarily disabled due to many failed attempts. Try again later.';
      } else if (result.error) {
        msg = result.error;
      }
      setError(msg);
      setTimeout(() => setError(''), 5000);
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-page">
      <motion.form
        className="admin-login-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="admin-login-badge">
          <span className="admin-login-badge-dot"></span>
          ADMIN PANEL
        </div>

        <h1 className="admin-login-title">Welcome Back</h1>
        <p className="admin-login-subtitle">
          Sign in with your Firebase credentials to manage your portfolio.
        </p>

        <div className="admin-form-group">
          <label>EMAIL ADDRESS</label>
          <input
            type="email"
            className="admin-input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>

        <div className="admin-form-group">
          <label>PASSWORD</label>
          <input
            type="password"
            className="admin-input"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <motion.p
            className="admin-login-error"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.p>
        )}

        <button type="submit" className="admin-login-btn" disabled={loading}>
          <span className="btn-icon"><HiOutlineArrowRightOnRectangle /></span>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </motion.form>
    </div>
  );
}
