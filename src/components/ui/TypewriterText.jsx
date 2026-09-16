import { useState, useEffect } from 'react';
import './TypewriterText.css';

export default function TypewriterText({ texts = [], speed = 80, deleteSpeed = 40, pauseTime = 2000 }) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (texts.length === 0) return;
    const currentText = texts[textIndex] || '';
    const hasTypedFullText = !isDeleting && charIndex >= currentText.length;
    const hasDeletedText = isDeleting && charIndex <= 0;
    const delay = hasTypedFullText ? pauseTime : (isDeleting ? deleteSpeed : speed);

    const timer = setTimeout(() => {
      if (hasTypedFullText) {
        setIsDeleting(true);
        return;
      }

      if (hasDeletedText) {
        setIsDeleting(false);
        setTextIndex(prev => (prev + 1) % texts.length);
        return;
      }

      const nextCharIndex = charIndex + (isDeleting ? -1 : 1);
      setCharIndex(nextCharIndex);
      setDisplayText(currentText.substring(0, nextCharIndex));
    }, delay);

    return () => clearTimeout(timer);
  }, [texts, textIndex, charIndex, isDeleting, deleteSpeed, speed, pauseTime]);

  return (
    <span className="typewriter code-font">
      <span className="typewriter-prefix" style={{ color: 'var(--blue-400)', marginRight: '6px' }}>&gt;</span>
      <span className="typewriter-text">{displayText}</span>
      <span className="typewriter-cursor" aria-hidden="true">_</span>
    </span>
  );
}
