import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import './Loader.css';

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const { t } = useLanguage();
  const hideTimerRef = useRef(null);

  const name = 'MUSTAFA EKRAMY';

  useEffect(() => {
    const duration = 2000; // 2 seconds total loading
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      const nextProgress = Math.min(100, Math.round((currentStep / steps) * 100));
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        hideTimerRef.current = setTimeout(() => setLoading(false), 300);
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const radius = 75;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="loader-ambient-glow" />

          <div className="loader-content">
            {/* Circular Progress Container */}
            <div className="circular-loader-wrapper">
              <svg className="circular-loader-svg" viewBox="0 0 180 180">
                <defs>
                  <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00A98F" />
                    <stop offset="50%" stopColor="#00C9A7" />
                    <stop offset="100%" stopColor="#55E4CE" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Track circle */}
                <circle
                  className="loader-track"
                  cx="90"
                  cy="90"
                  r={radius}
                  strokeWidth={strokeWidth}
                />

                {/* Animated progress circle */}
                <circle
                  className="loader-progress"
                  cx="90"
                  cy="90"
                  r={radius}
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  stroke="url(#circleGrad)"
                  filter="url(#glow)"
                />
              </svg>

              {/* Inner Circle Content */}
              <div className="loader-inner-text">
                <motion.span
                  className="loader-initials-text gradient-text"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  ME
                </motion.span>
                <span className="loader-percent-text">{progress}%</span>
              </div>
            </div>

            {/* Name & Subtitle below circle */}
            <motion.div
              className="loader-text-group"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h2 className="loader-name">{name.toUpperCase()}</h2>
              <p className="loader-subtitle">
                {t('loader.text') || 'LOADING PORTFOLIO'}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
