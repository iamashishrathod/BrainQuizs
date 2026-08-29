import React from 'react';
import { useTheme, THEME_PRESETS } from '../../context/ThemeContext';
import { AppTheme } from '../../types';
import { Palette, Check, Sparkles, X, Sun, Moon, Droplets, Compass } from 'lucide-react';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isOpen,
  onClose
}) => {
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

  const themeOptions: {
    id: AppTheme;
    title: string;
    description: string;
    icon: any;
    previewBg: string;
    previewCard: string;
    previewAccent: string;
    tag: string;
  }[] = [
    {
      id: 'black',
      title: '1. Black (Cyber Dark)',
      description: 'High-contrast pitch terminal dark mode with cyan and emerald neon cues',
      icon: Moon,
      previewBg: '#080808',
      previewCard: '#161616',
      previewAccent: '#38bdf8',
      tag: 'Default Cyber'
    },
    {
      id: 'white',
      title: '2. White (Crisp Light)',
      description: 'Ultra-clean bright paper-white academic interface with royal indigo accents',
      icon: Sun,
      previewBg: '#f8fafc',
      previewCard: '#ffffff',
      previewAccent: '#4f46e5',
      tag: 'Crisp Minimalist'
    },
    {
      id: 'navy',
      title: '3. Navy (Midnight Indigo)',
      description: 'Deep oceanic blue night mode with gentle violet and electric sky highlights',
      icon: Droplets,
      previewBg: '#0a0f1d',
      previewCard: '#1e293b',
      previewAccent: '#818cf8',
      tag: 'Academic Midnight'
    },
    {
      id: 'emerald',
      title: '4. Emerald (Matrix Forest)',
      description: 'Matrix-inspired deep forest slate canvas with vibrant jade & emerald accents',
      icon: Compass,
      previewBg: '#051310',
      previewCard: '#0f332c',
      previewAccent: '#10b981',
      tag: 'Bio Matrix'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl rounded-3xl border border-[#333333] bg-[#121212] text-white shadow-2xl overflow-hidden font-mono"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#262626] bg-[#161616] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#ffbd2e]/10 border border-[#ffbd2e]/30 flex items-center justify-center text-[#ffbd2e]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Website Visual Themes</h2>
              <p className="text-xs text-[#888888]">Choose from 4 tailored aesthetic appearances</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] text-[#888888] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Theme Cards */}
        <div className="p-6 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {themeOptions.map((opt) => {
              const isSelected = theme === opt.id;
              const Icon = opt.icon;

              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    setTheme(opt.id);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#38bdf8] ring-2 ring-[#38bdf8]/40 shadow-lg bg-[#181818]'
                      : 'border-[#2a2a2a] bg-[#141414] hover:border-[#383838] hover:bg-[#1a1a1a]'
                  }`}
                >
                  <div>
                    {/* Top row with color swatches & badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {/* 3 mini color dots showing theme palette */}
                        <div className="flex items-center -space-x-1">
                          <div 
                            className="w-4 h-4 rounded-full border border-black/40 shadow-xs" 
                            style={{ backgroundColor: opt.previewBg }} 
                          />
                          <div 
                            className="w-4 h-4 rounded-full border border-black/40 shadow-xs" 
                            style={{ backgroundColor: opt.previewCard }} 
                          />
                          <div 
                            className="w-4 h-4 rounded-full border border-black/40 shadow-xs" 
                            style={{ backgroundColor: opt.previewAccent }} 
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">{opt.tag}</span>
                      </div>

                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-[#38bdf8] text-black flex items-center justify-center font-bold text-xs">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-[#444444] group-hover:border-[#888888]" />
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-[#38bdf8]" />
                      <h3 className="text-sm font-bold text-white">{opt.title}</h3>
                    </div>

                    <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
                      {opt.description}
                    </p>
                  </div>

                  {/* Visual palette bar */}
                  <div className="mt-4 h-2 rounded-full overflow-hidden flex w-full border border-black/30">
                    <div className="flex-1" style={{ backgroundColor: opt.previewBg }} />
                    <div className="flex-1" style={{ backgroundColor: opt.previewCard }} />
                    <div className="flex-1" style={{ backgroundColor: opt.previewAccent }} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#262626] flex items-center justify-between text-xs">
            <span className="text-[#888888]">Active Theme: <strong className="text-white capitalize">{theme}</strong></span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#38bdf8] hover:bg-[#0284c7] text-black font-bold text-xs transition-colors"
            >
              Apply &amp; Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
