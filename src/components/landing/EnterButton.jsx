import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';
import './LoginButton.css';

export function EnterButton({ onClick, variant = 'top', disabled = false }) {
  const { t } = useTranslation();
  const label = t('landing.enterBtn', 'ENTER');

  return (
    <button
      type="button"
      className={`landing-enter-btn ${variant === 'bottom' ? 'landing-enter-btn--bottom' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      <span>{label}</span>
      <ArrowRight size={variant === 'bottom' ? 18 : 15} className="landing-enter-btn-icon" aria-hidden="true" />
    </button>
  );
}
