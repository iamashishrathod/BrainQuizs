import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { LandingPage } from './components/landing/LandingPage';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { TeacherDashboard } from './components/dashboard/TeacherDashboard';
import { TestListView } from './components/test-list/TestListView';
import { TestTakingEngine } from './components/test-taking/TestTakingEngine';
import { TestResultView } from './components/test-taking/TestResultView';
import { TestBuilderModal } from './components/test-builder/TestBuilderModal';
import { LeaderboardView } from './components/leaderboard/LeaderboardView';
import { TeacherGradingView } from './components/grading/TeacherGradingView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { ClaudeCodeStudio } from './components/claude-studio/ClaudeCodeStudio';
import { StudentAuthModal } from './components/auth/StudentAuthModal';
import { ProfileEditModal } from './components/profile/ProfileEditModal';
import { CandidateVerificationModal } from './components/exam-entry/CandidateVerificationModal';
import { ShareExamModal } from './components/share/ShareExamModal';
import { ThemeSelectorModal } from './components/theme/ThemeSelectorModal';

const MainAppContent: React.FC = () => {
  const { 
    activeView, 
    currentUser, 
    toast,
    isAuthModalOpen,
    setIsAuthModalOpen,
    isProfileModalOpen,
    setIsProfileModalOpen,
    isThemeModalOpen,
    setIsThemeModalOpen,
    isShareModalOpen,
    setIsShareModalOpen,
    shareTargetTest,
    isCandidateModalOpen,
    candidateModalTest,
    closeCandidateModal,
    startTestAttemptWithCandidate
  } = useApp();

  const { theme } = useTheme();

  // If on public landing page
  if (activeView === 'landing') {
    return (
      <div className="min-h-screen flex flex-col transition-colors duration-200" style={{ backgroundColor: 'var(--bq-canvas)', color: 'var(--bq-text-primary)' }}>
        <Navbar />
        <div className="flex-1">
          <LandingPage />
        </div>
        <footer className="h-9 border-t flex items-center px-4 justify-between text-[11px] font-mono select-none" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-muted)' }}>
          <div className="flex space-x-4">
            <span>CORE: ONLINE</span>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="hidden sm:inline">THEME: {theme.toUpperCase()}</span>
          </div>
          <div className="flex space-x-4 items-center">
            <span className="text-[#27c93f] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#27c93f] animate-pulse"></span>
              Connected
            </span>
            <span className="text-[#38bdf8]">v2.4.0-pro</span>
          </div>
        </footer>

        {/* Global Modals */}
        <StudentAuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
        />
        <ProfileEditModal 
          isOpen={isProfileModalOpen} 
          onClose={() => setIsProfileModalOpen(false)} 
        />
        <ThemeSelectorModal 
          isOpen={isThemeModalOpen} 
          onClose={() => setIsThemeModalOpen(false)} 
        />
        <ShareExamModal 
          test={shareTargetTest} 
          isOpen={isShareModalOpen} 
          onClose={() => setIsShareModalOpen(false)} 
        />
        <CandidateVerificationModal
          test={candidateModalTest}
          isOpen={isCandidateModalOpen}
          onClose={closeCandidateModal}
          onConfirmStart={(cand) => {
            if (candidateModalTest) {
              startTestAttemptWithCandidate(candidateModalTest, cand);
            }
          }}
        />
      </div>
    );
  }

  // If in an active test-taking session (focus mode / clean exam interface)
  if (activeView === 'taking-test' || activeView === 'take-test') {
    return (
      <div className="min-h-screen transition-colors duration-200" style={{ backgroundColor: 'var(--bq-canvas)', color: 'var(--bq-text-primary)' }}>
        <div className="p-2 sm:p-4 lg:p-6">
          <TestTakingEngine />
        </div>

        {/* Global Modals */}
        <ShareExamModal 
          test={shareTargetTest} 
          isOpen={isShareModalOpen} 
          onClose={() => setIsShareModalOpen(false)} 
        />
        <ThemeSelectorModal 
          isOpen={isThemeModalOpen} 
          onClose={() => setIsThemeModalOpen(false)} 
        />
      </div>
    );
  }

  // Standard Authenticated Dashboard Layout
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200" style={{ backgroundColor: 'var(--bq-canvas)', color: 'var(--bq-text-primary)' }}>
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 gap-5">
        {/* Left Navigation Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-18">
            <Sidebar />
          </div>
        </div>

        {/* Dynamic Main Viewport */}
        <main className="flex-1 min-w-0">
          {activeView === 'dashboard' && (
            currentUser.role === 'student' ? <StudentDashboard /> : <TeacherDashboard />
          )}
          {activeView === 'test-list' && <TestListView />}
          {activeView === 'test-result' && <TestResultView />}
          {activeView === 'builder' && <TestBuilderModal />}
          {activeView === 'leaderboard' && <LeaderboardView />}
          {activeView === 'grading' && <TeacherGradingView />}
          {activeView === 'analytics' && <AnalyticsView />}
          {activeView === 'claude-studio' && <ClaudeCodeStudio />}
        </main>
      </div>

      {/* User-friendly Global Footer Bar */}
      <footer className="h-10 border-t flex items-center px-4 justify-between text-xs select-none shadow-xs" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-muted)' }}>
        <div className="flex items-center space-x-3 sm:space-x-6 text-[11px]">
          <span className="font-semibold text-white capitalize">{currentUser.role.replace('_', ' ')} Portal</span>
          <span className="hidden md:inline">
            Candidate: <strong className="text-white">{currentUser.name}</strong> {currentUser.roll_no ? `(${currentUser.roll_no})` : ''}
          </span>
          <span className="hidden lg:inline capitalize">Theme: <strong className="text-[#38bdf8]">{theme}</strong></span>
        </div>
        
        {/* Prominent Center/Right Developer Signature */}
        <div className="flex items-center space-x-3 text-[11px]">
          <div className="flex items-center space-x-1.5 text-xs text-white">
            <span style={{ color: 'var(--bq-text-muted)' }}>Developed by</span>
            <span className="font-bold text-[#38bdf8] hover:underline cursor-pointer">
              Ashish Rathod (Ashu Banjara)
            </span>
          </div>
          <span className="text-[#22c55e] hidden sm:flex items-center gap-1 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse"></span>
            Sync Active
          </span>
        </div>
      </footer>

      {/* Global Modals */}
      <StudentAuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
      <ProfileEditModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />
      <ThemeSelectorModal 
        isOpen={isThemeModalOpen} 
        onClose={() => setIsThemeModalOpen(false)} 
      />
      <ShareExamModal 
        test={shareTargetTest} 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
      />
      <CandidateVerificationModal
        test={candidateModalTest}
        isOpen={isCandidateModalOpen}
        onClose={closeCandidateModal}
        onConfirmStart={(cand) => {
          if (candidateModalTest) {
            startTestAttemptWithCandidate(candidateModalTest, cand);
          }
        }}
      />

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-12 right-6 z-50 animate-in slide-in-from-bottom-5 font-mono">
          <div className={`px-4 py-2.5 rounded-xl shadow-2xl border text-xs font-semibold flex items-center space-x-2 ${
            toast.type === 'success'
              ? 'bg-[#111111] text-[#27c93f] border-[#27c93f]/60 shadow-[0_0_15px_rgba(39,201,63,0.2)]'
              : toast.type === 'error'
              ? 'bg-[#111111] text-[#ff5f56] border-[#ff5f56]/60 shadow-[0_0_15px_rgba(255,95,86,0.2)]'
              : 'bg-[#111111] text-[#38bdf8] border-[#38bdf8]/60 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
          }`}>
            <span className="w-2 h-2 rounded-full bg-current"></span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
