import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BackgroundVideo } from '../components/background/BackgroundVideo';
import { LANDING_VIDEO_URL, LANDING_VIDEO_MOBILE_URL } from '../components/background/videoUrls';
import { WeatherGPTIntro } from '../components/landing/WeatherGPTIntro';
import { EnterButton } from '../components/landing/EnterButton';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { useTranslation } from '../i18n/LanguageContext';

export function LandingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleEnter = useCallback(() => {
    navigate('/home');
  }, [navigate]);

  return (
    <main className="landing-stage">
      <BackgroundVideo
        src={LANDING_VIDEO_URL}
        mobileSrc={LANDING_VIDEO_MOBILE_URL}
        className="app-background-video landing-video"
        loop
        opacity={1}
      />

      <header className="landing-topbar is-visible">
        <span className="landing-topbar-brand">{t('common.appName', 'WeatherGPT')}</span>
        <div className="landing-topbar-actions">
          <LanguageSelector />
          <EnterButton onClick={handleEnter} variant="top" />
        </div>
      </header>

      <motion.div
        className="landing-content"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
      >
        <WeatherGPTIntro />
      </motion.div>

      <div className="landing-bottom-cta">
        <EnterButton onClick={handleEnter} variant="bottom" />
      </div>

      <footer className="landing-footer">
        {t('landing.footer')}
      </footer>
    </main>
  );
}
