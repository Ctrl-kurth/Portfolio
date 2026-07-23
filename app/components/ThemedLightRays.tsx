'use client';

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import LightRays from './LightRays';

const ThemedLightRays: React.FC = () => {
  const { theme } = useTheme();

  return (
    <LightRays
      raysOrigin="top-center"
      raysColor={theme === 'dark' ? '#ffffff' : '#d97706'}
      raysSpeed={theme === 'dark' ? 1.2 : 0.9}
      lightSpread={theme === 'dark' ? 0.8 : 1.2}
      rayLength={theme === 'dark' ? 2.5 : 3.5}
      pulsating={false}
      fadeDistance={theme === 'dark' ? 1.2 : 1.5}
      saturation={theme === 'dark' ? 1.2 : 1.0}
      followMouse={true}
      mouseInfluence={0.15}
      noiseAmount={theme === 'dark' ? 0.0 : 0.02}
      distortion={theme === 'dark' ? 0.0 : 0.04}
      className={`transition-opacity duration-700 ${theme === 'dark' ? 'opacity-[0.35]' : 'opacity-[0.45]'}`}
    />
  );
};

export default ThemedLightRays;
