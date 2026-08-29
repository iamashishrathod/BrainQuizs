import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  LayoutDashboard, 
  FileCheck2, 
  Trophy, 
  BarChart3, 
  CheckSquare, 
  Users, 
  Sparkles, 
  PlusCircle, 
  Building, 
  Layers, 
  ShieldAlert, 
  Palette,
  Edit,
  RotateCcw,
  Hash,
  Share2,
  Heart,
  UserCheck
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { 
    currentUser, 
    activeView, 
    setActiveView, 
    setIsProfileModalOpen, 
    setIsThemeModalOpen,
    resetAllWebsiteData
  } = useApp();
  
  const { theme } = useTheme();

  const getNavItems = () => {
    switch (currentUser.role) {
      case 'student':
        return [
          { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
          { id: 'test-list', label: 'Available Exams', icon: FileCheck2 },
          { id: 'leaderboard', label: 'Rankings & Leaderboard', icon: Trophy },
          { id: 'analytics', label: 'My Performance Analytics', icon: BarChart3 },
          { id: 'claude-studio', label: 'AI Tutor & Quiz Studio', icon: Sparkles, highlight: true },
        ];
      case 'teacher':
        return [
          { id: 'dashboard', label: 'Instructor Hub', icon: LayoutDashboard },
          { id: 'test-list', label: 'Manage All Exams', icon: FileCheck2 },
          { id: 'builder', label: 'Create Test (AI Builder)', icon: PlusCircle },
          { id: 'grading', label: 'Essay Grading Inbox', icon: CheckSquare },
          { id: 'analytics', label: 'Cohort Performance', icon: BarChart3 },
          { id: 'leaderboard', label: 'Candidate Rankings', icon: Trophy },
          { id: 'claude-studio', label: 'AI Question Synth', icon: Sparkles, highlight: true },
        ];
      case 'org_admin':
        return [
          { id: 'dashboard', label: 'Institution Overview', icon: LayoutDashboard },
          { id: 'roster', label: 'Faculty & Student Roster', icon: Users },
          { id: 'test-list', label: 'Curriculum Exams', icon: FileCheck2 },
          { id: 'builder', label: 'Author New Exam', icon: PlusCircle },
          { id: 'analytics', label: 'Institutional Telemetry', icon: BarChart3 },
          { id: 'leaderboard', label: 'Overall Rankings', icon: Trophy },
          { id: 'claude-studio', label: 'AI Assessment Studio', icon: Sparkles, highlight: true },
        ];
      case 'super_admin':
      default:
        return [
          { id: 'dashboard', label: 'System Overview', icon: LayoutDashboard },
          { id: 'roster', label: 'Tenant Directory', icon: Building },
          { id: 'test-list', label: 'Platform Exams', icon: Layers },
          { id: 'leaderboard', label: 'Global Leaderboard', icon: Trophy },
          { id: 'analytics', label: 'System Telemetry & Logs', icon: ShieldAlert },
          { id: 'claude-studio', label: 'AI Code & Quiz Studio', icon: Sparkles, highlight: true },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside 
      className="w-64 flex flex-col shrink-0 border rounded-3xl overflow-hidden min-h-[calc(100vh-6.5rem)] select-none transition-colors duration-200 shadow-md"
      style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
    >
      
      {/* Node / Organization Header */}
      <div className="p-3.5 border-b" style={{ borderColor: 'var(--bq-border-subtle)', backgroundColor: 'var(--bq-surface-2)' }}>
        <div className="flex items-center space-x-2.5 px-3 py-2 rounded-2xl border" style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}>
          <div className="w-8 h-8 rounded-xl bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] font-bold text-xs shadow-xs">
            {currentUser.organization_name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">{currentUser.organization_name}</p>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              <p className="text-[10px] text-[#888888] uppercase tracking-wider font-semibold truncate">{currentUser.role.replace('_', ' ')} Portal</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#888888]">
          Main Navigation
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-2xl text-xs transition-all relative group cursor-pointer ${
                isActive
                  ? 'bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/35 font-bold shadow-xs'
                  : 'text-[#888888] hover:bg-white/5 hover:text-white'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-[#38bdf8] rounded-r-full shadow-[0_0_8px_#38bdf8]" />
              )}
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#38bdf8]' : 'text-[#888888] group-hover:text-[#cccccc]'}`} />
              <span className="truncate">{item.label}</span>
              {item.highlight && (
                <span className="ml-auto text-[9px] font-bold bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30 px-1.5 py-0.5 rounded-md uppercase">
                  AI
                </span>
              )}
            </button>
          );
        })}

        {/* Quick Settings & Data Management */}
        <div className="pt-3 px-1 space-y-1">
          <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#888888]">
            Preferences &amp; Data
          </div>
          
          <button
            onClick={() => setIsThemeModalOpen(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs text-[#aaaaaa] hover:text-white hover:bg-white/5 border border-transparent hover:border-[#333333] transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Palette className="w-3.5 h-3.5 text-[#ffbd2e]" />
              <span>Theme Appearance</span>
            </div>
            <span className="text-[10px] font-bold uppercase text-[#38bdf8] bg-[#38bdf8]/10 px-2 py-0.5 rounded-md">
              {theme}
            </span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Clear all mock/previous test attempts and start with a clean leaderboard for live exam conduct?')) {
                resetAllWebsiteData();
              }
            }}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-2xl text-xs text-[#888888] hover:text-[#ff5f56] hover:bg-[#ff5f56]/10 border border-transparent hover:border-[#ff5f56]/30 transition-colors cursor-pointer"
            title="Clear all attempts for clean exam conduct"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#ff5f56]" />
            <span>Reset Exam Records</span>
          </button>
        </div>

      </div>

      {/* User Footer Card with Profile Edit on click */}
      <div className="p-2.5 border-t space-y-2" style={{ borderColor: 'var(--bq-border-subtle)', backgroundColor: 'var(--bq-surface-2)' }}>
        <div 
          onClick={() => setIsProfileModalOpen(true)}
          className="flex items-center space-x-2.5 p-2 rounded-2xl border hover:border-[#38bdf8] cursor-pointer transition-all group"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
          title="Click to edit profile, nickname, roll no & photo"
        >
          <div className="relative">
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={currentUser.name}
              className="w-8 h-8 rounded-xl object-cover border border-[#38bdf8]/50 group-hover:scale-105 transition-transform"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate group-hover:text-[#38bdf8] transition-colors">{currentUser.name}</p>
            <p className="text-[10px] text-[#888888] truncate flex items-center gap-1">
              {currentUser.roll_no ? `Roll: ${currentUser.roll_no}` : (currentUser.nickname ? `@${currentUser.nickname}` : 'Student')}
            </p>
          </div>
          <Edit className="w-3 h-3 text-[#888888] group-hover:text-[#38bdf8]" />
        </div>

        {/* Developer Attribution in Sidebar */}
        <div className="px-2 py-1 text-center border-t border-white/5 pt-2">
          <p className="text-[10px] text-[#888888] font-medium flex items-center justify-center gap-1 leading-tight">
            <span>Developed by</span>
            <span className="font-bold text-white hover:text-[#38bdf8] transition-colors">
              Ashish Rathod
            </span>
          </p>
          <p className="text-[9px] text-[#38bdf8] font-semibold">
            (Ashu Banjara)
          </p>
        </div>
      </div>

    </aside>
  );
};
