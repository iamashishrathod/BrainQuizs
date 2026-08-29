import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppTheme } from '../types';

interface ThemeContextType {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  themeConfig: {
    name: string;
    label: string;
    description: string;
    color: string;
    bgClass: string;
    cardClass: string;
    textClass: string;
    borderClass: string;
    accentClass: string;
  };
}

export const THEME_PRESETS: Record<AppTheme, {
  name: AppTheme;
  label: string;
  description: string;
  color: string;
  bgClass: string;
  cardClass: string;
  textClass: string;
  borderClass: string;
  accentClass: string;
}> = {
  black: {
    name: 'black',
    label: 'Cyber Dark',
    description: 'Pitch black terminal with neon cyan & emerald highlights',
    color: '#080808',
    bgClass: 'bg-[#080808]',
    cardClass: 'bg-[#121212]',
    textClass: 'text-[#e5e5e5]',
    borderClass: 'border-[#262626]',
    accentClass: 'text-[#38bdf8] border-[#38bdf8]/40 bg-[#38bdf8]'
  },
  white: {
    name: 'white',
    label: 'Crisp Light',
    description: 'Clean minimalist white academic layout with deep indigo accents',
    color: '#f8fafc',
    bgClass: 'bg-[#f8fafc]',
    cardClass: 'bg-[#ffffff]',
    textClass: 'text-[#0f172a]',
    borderClass: 'border-[#e2e8f0]',
    accentClass: 'text-[#4f46e5] border-[#4f46e5]/40 bg-[#4f46e5]'
  },
  navy: {
    name: 'navy',
    label: 'Midnight Navy',
    description: 'Deep royal oceanic blue with violet & sky luminous gradients',
    color: '#0a0f1d',
    bgClass: 'bg-[#0a0f1d]',
    cardClass: 'bg-[#111827]',
    textClass: 'text-[#f1f5f9]',
    borderClass: 'border-[#1e293b]',
    accentClass: 'text-[#818cf8] border-[#818cf8]/40 bg-[#818cf8]'
  },
  emerald: {
    name: 'emerald',
    label: 'Matrix Forest',
    description: 'Deep cybernetic forest slate with electric emerald illumination',
    color: '#051310',
    bgClass: 'bg-[#051310]',
    cardClass: 'bg-[#09231e]',
    textClass: 'text-[#ecfdf5]',
    borderClass: 'border-[#133e35]',
    accentClass: 'text-[#10b981] border-[#10b981]/40 bg-[#10b981]'
  }
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    const saved = localStorage.getItem('bq_theme') as AppTheme;
    if (saved && THEME_PRESETS[saved]) {
      return saved;
    }
    return 'black';
  });

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('bq_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themeConfig: THEME_PRESETS[theme]
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
