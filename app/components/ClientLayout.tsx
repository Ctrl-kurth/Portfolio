'use client';

import React from 'react';
import { ThemeProvider } from '../context/ThemeContext';
import ThemedLightRays from './ThemedLightRays';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0 }} className="pointer-events-none">
        <ThemedLightRays />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </ThemeProvider>
  );
}
