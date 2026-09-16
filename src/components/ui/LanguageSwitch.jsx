import { useLanguage } from '../../context/LanguageContext';
import { HiOutlineLanguage } from 'react-icons/hi2';
import './LanguageSwitch.css';

export default function LanguageSwitch() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      className="language-switch"
      onClick={toggleLanguage}
      aria-label={`Switch to ${language === 'en' ? 'Arabic' : 'English'}`}
      title={t('general.language')}
    >
      <HiOutlineLanguage className="lang-icon" />
      <span className="lang-label">{t('general.language')}</span>
    </button>
  );
}
