import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { UserRole } from '../../types';
import { 
  Brain, 
  Check, 
  ChevronDown, 
  Sparkles, 
  ShieldCheck, 
  GraduationCap, 
  School, 
  Building2, 
  Palette, 
  User, 
  LogIn, 
  Hash,
  Home,
  LayoutDashboard,
  FileCheck2,
  Trophy,
  CheckSquare,
  Sparkle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    setRole, 
    activeView, 
    setActiveView, 
    setIsAuthModalOpen, 
    setIsProfileModalOpen, 
    setIsThemeModalOpen 
  } = useApp();
  
  const { theme } = useTheme();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const roleOptions: { role: UserRole; label: string; icon: any; color: string; persona: string }[] = [
    { role: 'student', label: 'Student Portal', persona: 'Alex Rivera', icon: GraduationCap, color: 'text-[#38bdf8]' },
    { role: 'teacher', label: 'Instructor Hub', persona: 'Prof. Vance', icon: School, color: 'text-[#22c55e]' },
    { role: 'org_admin', label: 'Institution Admin', persona: 'Dr. Elena', icon: Building2, color: 'text-[#f59e0b]' },
    { role: 'super_admin', label: 'Root System Admin', persona: 'Devon Root', icon: ShieldCheck, color: 'text-[#ef4444]' },
  ];

  return (
    <header 
      className="sticky top-0 z-40 w-full border-b select-none transition-colors duration-200 backdrop-blur-md"
      style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Logo & Candidate Badge */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2.5 cursor-pointer group"
              onClick={() => setActiveView('landing')}
            >
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md group-hover:scale-105"
                style={{ backgroundColor: 'var(--bq-accent-bg)', border: '1px solid var(--bq-border)' }}
              >
                <Brain className="w-5 h-5 text-[#38bdf8]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5 font-heading">
                  <span className="font-extrabold tracking-tight text-base text-white">
                    Brain<span className="text-[#38bdf8]">Quizs</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30">
                    PRO
                  </span>
                </div>
                <span className="text-[10px] text-[#888888] font-medium hidden sm:inline">Online Testing &amp; Exam Portal</span>
              </div>
            </div>

            {/* Candidate Roll Badge (if set) */}
            {currentUser.roll_no && (
              <div 
                onClick={() => setIsProfileModalOpen(true)}
                className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all hover:scale-102 border"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
                title="Edit Roll Number or Profile Photo"
              >
                <Hash className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>Roll: <strong className="text-white">{currentUser.roll_no}</strong></span>
              </div>
            )}
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 text-xs font-medium">
            <button
              onClick={() => setActiveView('landing')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'landing'
                  ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold border border-[#38bdf8]/30 shadow-xs'
                  : 'text-[#888888] hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveView('dashboard')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'dashboard'
                  ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold border border-[#38bdf8]/30 shadow-xs'
                  : 'text-[#888888] hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveView('test-list')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'test-list'
                  ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold border border-[#38bdf8]/30 shadow-xs'
                  : 'text-[#888888] hover:text-white hover:bg-white/5'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Tests &amp; Exams</span>
            </button>

            <button
              onClick={() => setActiveView('leaderboard')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'leaderboard'
                  ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold border border-[#38bdf8]/30 shadow-xs'
                  : 'text-[#888888] hover:text-white hover:bg-white/5'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Leaderboard</span>
            </button>

            {currentUser.role === 'teacher' && (
              <button
                onClick={() => setActiveView('grading')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                  activeView === 'grading'
                    ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold border border-[#38bdf8]/30 shadow-xs'
                    : 'text-[#888888] hover:text-white hover:bg-white/5'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Grading</span>
              </button>
            )}

            <button
              onClick={() => setActiveView('claude-studio')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeView === 'claude-studio'
                  ? 'bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/50 shadow-[0_0_12px_rgba(56,189,248,0.25)] font-bold'
                  : 'text-[#38bdf8] hover:bg-[#38bdf8]/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>AI Tutor Studio</span>
            </button>
          </nav>

          {/* Right Action Bar: Theme, Login, Profile & Role Switcher */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Theme Selector Trigger */}
            <button
              onClick={() => setIsThemeModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs text-[#cccccc] hover:text-white transition-all cursor-pointer shadow-xs"
              style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              title="Change Theme (Black, White, Navy, Emerald)"
            >
              <Palette className="w-3.5 h-3.5 text-[#ffbd2e]" />
              <span className="hidden sm:inline capitalize text-[11px] font-semibold">{theme}</span>
            </button>

            {/* Quick Student Login Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#22c55e]/10 hover:bg-[#22c55e]/20 border border-[#22c55e]/30 text-xs text-[#22c55e] font-bold transition-all cursor-pointer shadow-xs"
              title="Student Direct Login (No OTP Needed)"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">Student Login</span>
            </button>

            {/* Student Profile & Photo Trigger */}
            <div 
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center space-x-2 px-2.5 py-1.5 rounded-xl border cursor-pointer transition-all hover:scale-102 group shadow-xs"
              style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              title="Click to edit profile, nickname, roll number & photo"
            >
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full object-cover border border-[#38bdf8]/60"
              />
              <div className="hidden sm:block text-left text-xs leading-tight">
                <div className="font-bold text-white text-[11px] group-hover:text-[#38bdf8] transition-colors truncate max-w-[90px]">
                  {currentUser.nickname ? `@${currentUser.nickname}` : currentUser.name.split(' ')[0]}
                </div>
              </div>
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border text-xs text-[#cccccc] hover:text-white transition-all cursor-pointer shadow-xs"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
                title="Switch Persona"
              >
                <div className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
                <span className="capitalize text-[11px] font-semibold">{currentUser.role.replace('_', ' ')}</span>
                <ChevronDown className="w-3 h-3 text-[#888888]" />
              </button>

              {roleDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-60 rounded-2xl shadow-2xl border py-2 z-50 animate-in fade-in zoom-in-95"
                  style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
                >
                  <div className="px-3 py-1.5 border-b" style={{ borderColor: 'var(--bq-border-subtle)' }}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#888888]">SWITCH ACCESS ROLE</p>
                  </div>
                  <div className="py-1">
                    {roleOptions.map(opt => {
                      const Icon = opt.icon;
                      const isSelected = currentUser.role === opt.role;
                      return (
                        <button
                          key={opt.role}
                          onClick={() => {
                            setRole(opt.role);
                            setRoleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors cursor-pointer ${
                            isSelected 
                              ? 'bg-[#38bdf8]/15 text-[#38bdf8] font-bold' 
                              : 'text-[#aaaaaa] hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <Icon className={`w-4 h-4 ${opt.color}`} />
                            <div>
                              <div className="leading-tight font-medium">{opt.label}</div>
                              <div className="text-[10px] text-[#888888]">{opt.persona}</div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
