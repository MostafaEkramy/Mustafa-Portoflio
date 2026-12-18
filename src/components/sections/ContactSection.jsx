import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { HiOutlineEnvelope, HiOutlineMapPin, HiOutlinePaperAirplane } from 'react-icons/hi2';
import './ContactSection.css';

export default function ContactSection() {
  const { t, language } = useLanguage();
  const { data } = useData();
  const profile = data.profile;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMessage('');

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      '',
      form.message,
    ].join('\n');
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;

    try {
      if (!db) {
        throw new Error('Firestore is unavailable');
      }
      await addDoc(collection(db, 'contactMessages'), {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
      statusTimerRef.current = setTimeout(() => setStatus(''), 5000);
    } catch (err) {
      console.error('Failed to submit contact form to Firestore:', err);
      setStatus('error');
      setErrorMessage(
        language === 'ar'
          ? 'تعذر الإرسال عبر الخادم. تم فتح تطبيق البريد كبديل مع الاحتفاظ برسالتك.'
          : 'Could not send via server. Opening your email client as a fallback — your message has been preserved.'
      );
      window.location.href = mailto;
    }
  };

  const contactCards = [
    {
      icon: <FaWhatsapp />,
      label: t('contact.whatsapp'),
      value: profile.phone,
      href: profile.social.whatsapp,
      isLtr: true,
    },
    {
      icon: <HiOutlineEnvelope />,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <HiOutlineMapPin />,
      label: t('contact.location'),
      value: t('contact.locationValue'),
      href: null,
    },
  ];

  return (
    <section id="contact" className="section contact-section" aria-label="Contact">
      <div className="container">
        <SectionHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />

        <div className="contact-grid">
          {/* Contact Form */}
          <motion.form
            className="contact-form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">{t('contact.name')}</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder={t('contact.name')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">{t('contact.email')}</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder={t('contact.email')}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">{t('contact.subject')}</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="form-input"
                placeholder={t('contact.subject')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">{t('contact.message')}</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className="form-input form-textarea"
                placeholder={t('contact.message')}
                rows={5}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                t('contact.sending')
              ) : (
                <><HiOutlinePaperAirplane /> {t('contact.send')}</>
              )}
            </button>

            {status === 'success' && (
              <motion.p
                className="form-success"
                role="status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✓ {t('contact.success')}
              </motion.p>
            )}

            {status === 'error' && (
              <motion.p
                className="form-error"
                role="alert"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {errorMessage || t('contact.error')}
              </motion.p>
            )}
          </motion.form>

          {/* Contact Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-cards">
               {contactCards.map((card, i) => {
                  const CardWrapper = card.href ? 'a' : 'div';
                  const wrapperProps = card.href ? {
                    href: card.href,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    style: { textDecoration: 'none', color: 'inherit' },
                  } : {};

                  return (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.03 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      <CardWrapper className="contact-card glass-card" {...wrapperProps}>
                        <div className="contact-card-icon">{card.icon}</div>
                        <div>
                          <span className="contact-card-label">{card.label}</span>
                          <span
                            className="contact-card-value"
                            dir={card.isLtr ? 'ltr' : undefined}
                            style={card.isLtr ? { direction: 'ltr', unicodeBidi: 'isolate' } : undefined}
                          >
                            {card.value}
                          </span>
                        </div>
                      </CardWrapper>
                    </motion.div>
                  );
                })}
              </div>

              {/* Follow Me Social Section */}
              <motion.div
                className="contact-social glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <h4 className="contact-social-title">{t('contact.social')}</h4>
                <div className="social-links">
                  {profile.social.facebook && (
                    <a href={profile.social.facebook} target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="Facebook">
                      <FaFacebookF />
                    </a>
                  )}
                  {profile.social.instagram && (
                    <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                  )}
                  {profile.social.linkedin && (
                    <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="LinkedIn">
                      <FaLinkedinIn />
                    </a>
                  )}
                  {profile.social.whatsapp && (
                    <a href={profile.social.whatsapp} target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="WhatsApp">
                      <FaWhatsapp />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
