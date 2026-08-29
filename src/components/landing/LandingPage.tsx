import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { 
  Brain, 
  Check, 
  Sparkles, 
  ArrowRight, 
  GraduationCap, 
  School, 
  Building2, 
  ShieldCheck, 
  PlusCircle, 
  FileCheck, 
  Zap, 
  Trophy, 
  User, 
  History, 
  CheckCircle2, 
  Laptop, 
  Clock, 
  Lock, 
  BarChart4, 
  Share2,
  BookOpen,
  HelpCircle,
  Award,
  Heart,
  Star,
  LogIn,
  CheckSquare,
  QrCode
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveView, setRole, tests, setIsAuthModalOpen, setIsThemeModalOpen } = useApp();
  const [selectedAudience, setSelectedAudience] = useState<UserRole>('student');

  const audienceData: Record<UserRole, { title: string; desc: string; bullets: string[]; cta: string; icon: any }> = {
    student: {
      title: 'Student Learning & Exam Portal',
      desc: 'Take timed tests with live countdown timers, instant scoring, step-by-step AI answer explanations, and compete on the global leaderboard.',
      bullets: ['Server-authoritative timer synchronization', 'Instant auto-calculated scorecard & marks', 'AI-powered question explanations & revision coach', 'Verifiable performance records & rankings'],
      cta: 'Explore Exams as Student',
      icon: GraduationCap
    },
    teacher: {
      title: 'Instructor Assessment Hub',
      desc: 'Create multi-format question banks, generate complete 50-question tests with AI in seconds, auto-grade MCQs, and review subjective essays.',
      bullets: ['AI-powered 50-question test generator with rubric', 'Custom negative marking ratio configurations', 'Manual grading inbox for short-answer essays', 'Detailed item-level difficulty diagnostics'],
      cta: 'Open Instructor Hub',
      icon: School
    },
    org_admin: {
      title: 'Institution & Department Node',
      desc: 'Centralized exam administration for schools, colleges, coaching centers, and universities with student-faculty roster management.',
      bullets: ['Multi-department cohort management', 'Student & faculty roster directory', 'Scheduled live exam batches & share links', 'Institutional analytics & performance reports'],
      cta: 'Launch Institution Portal',
      icon: Building2
    },
    super_admin: {
      title: 'Root System & Platform Management',
      desc: 'Enterprise-grade assessment infrastructure ensuring zero downtime, anti-cheat audit trails, and multi-tenant exam conduct.',
      bullets: ['High-concurrency exam delivery engine', 'Anti-cheat audit telemetry and deterrent logs', 'Custom theme & branding customization', 'Global leaderboard & database controls'],
      cta: 'Access System Console',
      icon: ShieldCheck
    }
  };

  const featureCards = [
    {
      id: 'feat-1',
      title: 'AI Question Generator',
      desc: 'Generate up to 50 comprehensive questions (MCQs, True/False, Short Answer) instantly with customizable difficulty and rubrics.',
      icon: Sparkles,
      color: 'text-[#38bdf8]',
      bg: 'bg-[#38bdf8]/10'
    },
    {
      id: 'feat-2',
      title: 'Timed Live Exams',
      desc: 'Server-authoritative timer, single-question navigation, auto-save state, and smooth candidate verification.',
      icon: Clock,
      color: 'text-[#22c55e]',
      bg: 'bg-[#22c55e]/10'
    },
    {
      id: 'feat-3',
      title: 'Instant Scoring & Penalties',
      desc: 'Automated instant grading upon submission with configurable negative marking penalties and comprehensive scorecards.',
      icon: Zap,
      color: 'text-[#eab308]',
      bg: 'bg-[#eab308]/10'
    },
    {
      id: 'feat-4',
      title: 'Real-Time Leaderboard',
      desc: 'Live dynamic leaderboard matrix with smart tie-breaking (highest score and fastest completion time).',
      icon: Trophy,
      color: 'text-[#f97316]',
      bg: 'bg-[#f97316]/10'
    },
    {
      id: 'feat-5',
      title: 'Share Exam Link & QR',
      desc: 'Share direct exam links, copy invite codes, and generate scannable QR codes for seamless student participation.',
      icon: Share2,
      color: 'text-[#818cf8]',
      bg: 'bg-[#818cf8]/10'
    },
    {
      id: 'feat-6',
      title: 'Student Profiles & Themes',
      desc: 'Personalized student profiles with nickname, roll number (e.g., 4RB-39), avatar photo, and 4 theme modes (Black, White, Navy, Emerald).',
      icon: User,
      color: 'text-[#ec4899]',
      bg: 'bg-[#ec4899]/10'
    }
  ];

  const steps = [
    { num: '01', title: 'Login or Register', desc: 'Direct student login with mobile number and name — no OTP required.' },
    { num: '02', title: 'Select Your Exam', desc: 'Browse available tests or enter via a shared exam link or QR code.' },
    { num: '03', title: 'Verify Details', desc: 'Confirm your full name and roll number (e.g. 4RB-39, 20) before starting.' },
    { num: '04', title: 'Take Timed Test', desc: 'Answer questions with live autosave, question palette, and anti-cheat guard.' },
    { num: '05', title: 'View Score & Rank', desc: 'Get instant marks, AI answer rationale, and see your rank on the leaderboard.' }
  ];

  const ActiveAudienceIcon = audienceData[selectedAudience].icon;

  return (
    <div className="w-full transition-colors duration-200" style={{ backgroundColor: 'var(--bq-canvas)', color: 'var(--bq-text-primary)' }}>
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-18 md:pb-24 overflow-hidden border-b" style={{ borderColor: 'var(--bq-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Headline & Value Prop */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div 
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold shadow-xs"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-primary)' }}
              >
                <span className="flex h-2 w-2 rounded-full bg-[#22c55e] animate-pulse"></span>
                <span>Next-Gen Smart Online Examination Platform</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15] text-white">
                Smart Testing. Better Learning.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#22c55e]">
                  Bright Future.
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--bq-text-muted)' }}>
                Conduct secure online quizzes, timed competitive exams, and auto-evaluated assessments. 
                Equipped with instant AI explanations, candidate roll verification, live leaderboards, and sharable exam links.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setRole('student');
                    setActiveView('test-list');
                  }}
                  className="flex items-center space-x-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#38bdf8] to-[#2563eb] text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:opacity-95 hover:scale-102 active:scale-95 transition-all cursor-pointer"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Start Taking Tests</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setRole('teacher');
                    setActiveView('dashboard');
                  }}
                  className="flex items-center space-x-2 px-5 py-3.5 rounded-2xl border text-sm font-semibold hover:border-[#38bdf8] transition-all cursor-pointer shadow-xs"
                  style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
                >
                  <School className="w-4 h-4 text-[#22c55e]" />
                  <span>Instructor Hub</span>
                </button>

                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center space-x-2 px-4 py-3.5 rounded-2xl border text-xs sm:text-sm font-semibold hover:border-[#22c55e] text-[#22c55e] transition-all cursor-pointer"
                  style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Quick Student Login</span>
                </button>
              </div>

              {/* Key Trust Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: 'var(--bq-border-subtle)' }}>
                <div className="space-y-0.5">
                  <div className="text-xl sm:text-2xl font-extrabold text-white">50+ Qs</div>
                  <div className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>AI Synth in 1-Click</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#22c55e]">0.0s</div>
                  <div className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>Instant Evaluation</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#38bdf8]">4 Themes</div>
                  <div className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>Custom UI Styles</div>
                </div>
              </div>

            </div>

            {/* Right Column: Live Interactive Exam Showcase Card */}
            <div className="lg:col-span-5">
              <div 
                className="p-6 rounded-3xl border shadow-2xl relative overflow-hidden"
                style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
              >
                {/* Header of Preview Card */}
                <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--bq-border-subtle)' }}>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                    <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                    <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
                    <span className="text-xs font-semibold ml-2 text-white">Live Exam Preview</span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30">
                    Active Session
                  </span>
                </div>

                {/* Body Content */}
                <div className="py-4 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Full Stack Engineering Assessment</span>
                    <span className="font-mono font-bold text-[#38bdf8] bg-[#38bdf8]/10 px-2 py-0.5 rounded">28:45 mins left</span>
                  </div>

                  {/* Sample Question Box */}
                  <div className="p-4 rounded-2xl border space-y-3" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}>
                    <div className="text-xs font-bold text-[#38bdf8]">QUESTION 04 / 50 • MULTIPLE CHOICE</div>
                    <p className="text-xs font-medium text-white leading-relaxed">
                      Which mechanism is best suited for maintaining tenant isolation and row-level security in multi-tenant relational databases?
                    </p>
                    
                    <div className="space-y-2 pt-1">
                      {[
                        { key: 'A', text: 'Application-level string concatenation filters' },
                        { key: 'B', text: 'PostgreSQL Row-Level Security (RLS) policies', correct: true },
                        { key: 'C', text: 'Shared client-side browser local state', },
                        { key: 'D', text: 'Global admin service credentials', }
                      ].map(opt => (
                        <div 
                          key={opt.key}
                          className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all ${
                            opt.correct 
                              ? 'bg-[#22c55e]/15 border-[#22c55e]/50 text-white font-semibold' 
                              : 'border-transparent text-[#888888]'
                          }`}
                          style={!opt.correct ? { backgroundColor: 'var(--bq-surface-1)' } : {}}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-[10px] ${
                              opt.correct ? 'bg-[#22c55e] text-black' : 'bg-white/10 text-white'
                            }`}>
                              {opt.key}
                            </span>
                            <span>{opt.text}</span>
                          </div>
                          {opt.correct && <CheckCircle2 className="w-4 h-4 text-[#22c55e]" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Leaderboard Snippet */}
                  <div className="p-3 rounded-2xl border flex items-center justify-between text-xs" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}>
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-4 h-4 text-[#f59e0b]" />
                      <span className="font-semibold text-white">Topper: Alex Rivera (4RB-39)</span>
                    </div>
                    <span className="font-bold text-[#22c55e]">Score: 96% (Rank #1)</span>
                  </div>

                </div>

                {/* Footer Button inside preview */}
                <button
                  onClick={() => {
                    setRole('student');
                    setActiveView('test-list');
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#38bdf8] hover:bg-[#0284c7] text-black font-bold text-xs transition-all text-center cursor-pointer shadow-md"
                >
                  Join This Exam Online Now &rarr;
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Role-Based Audiences Section */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b" style={{ borderColor: 'var(--bq-border)' }}>
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">TAILORED FOR EVERY ROLE</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Designed for Students, Teachers &amp; Institutions
          </h2>
          <p className="text-xs sm:text-sm max-w-2xl mx-auto" style={{ color: 'var(--bq-text-muted)' }}>
            Seamlessly switch between role-based perspectives to experience tailored dashboards, custom workflows, and granular permissions.
          </p>

          {/* Tab Selector */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {(['student', 'teacher', 'org_admin', 'super_admin'] as UserRole[]).map((role) => {
              const isSelected = selectedAudience === role;
              const Icon = audienceData[role].icon;
              return (
                <button
                  key={role}
                  onClick={() => setSelectedAudience(role)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#38bdf8] text-black shadow-md'
                      : 'border text-[#888888] hover:text-white'
                  }`}
                  style={!isSelected ? { backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' } : {}}
                >
                  <Icon className="w-4 h-4" />
                  <span className="capitalize">{role.replace('_', ' ')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audience Content Box */}
        <div 
          className="p-6 sm:p-8 rounded-3xl border shadow-xl"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#38bdf8]/15 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8]">
                  <ActiveAudienceIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    {audienceData[selectedAudience].title}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
                    Optimized workspace experience
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--bq-text-muted)' }}>
                {audienceData[selectedAudience].desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {audienceData[selectedAudience].bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end">
              <button
                onClick={() => {
                  setRole(selectedAudience);
                  setActiveView(selectedAudience === 'student' ? 'test-list' : 'dashboard');
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#38bdf8] to-[#2563eb] text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/20 hover:scale-102 transition-all cursor-pointer text-center"
              >
                {audienceData[selectedAudience].cta} &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b" style={{ borderColor: 'var(--bq-border)' }}>
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#22c55e]">COMPREHENSIVE CAPABILITIES</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Everything You Need for Flawless Exams
          </h2>
          <p className="text-xs sm:text-sm max-w-2xl mx-auto" style={{ color: 'var(--bq-text-muted)' }}>
            From AI-driven test authoring and automated question generation to anti-cheat deterrence and instant leaderboard rankings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div 
                key={card.id}
                className="p-6 rounded-3xl border transition-all duration-200 hover:-translate-y-1 hover:border-[#38bdf8] shadow-md"
                style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
              >
                <div className={`w-12 h-12 rounded-2xl ${card.bg} flex items-center justify-center ${card.color} mb-4 shadow-xs`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-base text-white mb-2">{card.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--bq-text-muted)' }}>
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step-by-Step How It Works */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b" style={{ borderColor: 'var(--bq-border)' }}>
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#818cf8]">SIMPLE WORKFLOW</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            How BrainQuizs Works in 5 Easy Steps
          </h2>
          <p className="text-xs sm:text-sm max-w-xl mx-auto" style={{ color: 'var(--bq-text-muted)' }}>
            Designed for frictionless exam participation and instant academic evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl border relative flex flex-col justify-between"
              style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
            >
              <div>
                <span className="font-heading font-extrabold text-2xl text-[#38bdf8] block mb-2">
                  {step.num}
                </span>
                <h4 className="font-heading font-bold text-sm text-white mb-1.5">{step.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--bq-text-muted)' }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prominent Footer with Requested Developer Attribution */}
      <footer className="border-t py-12" style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Main Footer Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--bq-border-subtle)' }}>
            
            {/* Logo & Slogan */}
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-2xl flex items-center justify-center border shadow-md"
                style={{ backgroundColor: 'var(--bq-accent-bg)', borderColor: 'var(--bq-border)' }}
              >
                <Brain className="w-6 h-6 text-[#38bdf8]" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg text-white">
                  Brain<span className="text-[#38bdf8]">Quizs</span>
                </span>
                <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
                  Smart Testing. Better Learning. Bright Future.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setRole('student');
                  setActiveView('test-list');
                }}
                className="px-4 py-2 rounded-xl bg-[#38bdf8] text-black text-xs font-bold hover:bg-[#0284c7] transition-all cursor-pointer"
              >
                Explore Exams
              </button>
              <button
                onClick={() => {
                  setRole('teacher');
                  setActiveView('dashboard');
                }}
                className="px-4 py-2 rounded-xl border text-xs font-semibold hover:border-[#38bdf8] text-white transition-all cursor-pointer"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              >
                Instructor Hub
              </button>
              <button
                onClick={() => setActiveView('leaderboard')}
                className="px-4 py-2 rounded-xl border text-xs font-semibold hover:border-[#f59e0b] text-[#f59e0b] transition-all cursor-pointer"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              >
                Live Leaderboard
              </button>
              <button
                onClick={() => setIsThemeModalOpen(true)}
                className="px-4 py-2 rounded-xl border text-xs font-semibold hover:border-[#ffbd2e] text-[#ffbd2e] transition-all cursor-pointer"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              >
                Change Theme
              </button>
            </div>

          </div>

          {/* DEVELOPED BY ASHISH RATHOD (ASHU BANJARA) ATTRIBUTION CARD */}
          <div 
            className="p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg"
            style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#38bdf8] to-[#818cf8] flex items-center justify-center text-white font-extrabold text-base shadow-md">
                AR
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#38bdf8]">
                    CREATOR &amp; LEAD ARCHITECT
                  </span>
                </div>
                <h4 className="font-heading font-extrabold text-base text-white">
                  Developed by Ashish Rathod <span className="text-[#38bdf8]">(Ashu Banjara)</span>
                </h4>
                <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
                  Crafted for high-performance online examination &amp; academic evaluation excellence.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-semibold text-[#22c55e] bg-[#22c55e]/10 border border-[#22c55e]/30 px-3.5 py-1.5 rounded-full">
              <Heart className="w-3.5 h-3.5 fill-[#22c55e]" />
              <span>Developed by Ashish Rathod (Ashu Banjara)</span>
            </div>
          </div>

          {/* Copyright Sub-footer */}
          <div className="text-center pt-2">
            <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
              &copy; {new Date().getFullYear()} BrainQuizs Engine • Developed by <strong>Ashish Rathod (Ashu Banjara)</strong>. All rights reserved.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
};
