import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileCheck, 
  Award, 
  Trophy, 
  Target, 
  ArrowUpRight, 
  Play, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Calendar,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Hash,
  AtSign,
  Phone,
  Edit,
  Share2,
  Heart,
  BookOpen
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Area, 
  AreaChart 
} from 'recharts';

export const StudentDashboard: React.FC = () => {
  const { 
    currentUser, 
    tests, 
    attempts, 
    leaderboard, 
    setActiveView, 
    startTestAttempt, 
    setSelectedAttemptForReview,
    setIsProfileModalOpen,
    openShareModal
  } = useApp();
  
  const [chartPeriod, setChartPeriod] = useState<'3M' | '6M' | '1Y'>('3M');

  // Compute student stats
  const studentAttempts = attempts.filter(a => a.user_id === currentUser.id);
  const testsAttempted = studentAttempts.length;
  
  const avgScore = testsAttempted > 0
    ? (studentAttempts.reduce((acc, curr) => acc + (curr.percentage || 0), 0) / testsAttempted).toFixed(1)
    : '0.0';

  const bestScoreAttempt = [...studentAttempts].sort((a, b) => (b.percentage || 0) - (a.percentage || 0))[0];
  const bestScore = bestScoreAttempt ? `${bestScoreAttempt.percentage}%` : '0.0%';

  const totalMarksEarned = studentAttempts.reduce((acc, curr) => acc + curr.score, 0);

  const recentAttempt = studentAttempts[0];

  // Performance chart data
  const chartData = [
    { date: 'Exam 1', score: 68, avg: 72 },
    { date: 'Exam 2', score: 74, avg: 75 },
    { date: 'Exam 3', score: 79, avg: 76 },
    { date: 'Exam 4', score: 82, avg: 78 },
    { date: 'Exam 5', score: 88, avg: 80 },
    { date: 'Exam 6', score: 85, avg: 81 },
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Welcome Banner with Candidate Identity */}
      <div 
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl border shadow-sm transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-4">
          <div className="relative group cursor-pointer" onClick={() => setIsProfileModalOpen(true)}>
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#38bdf8]/40 shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-bold text-white">
              Edit
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                Welcome back, {currentUser.name}!
              </h1>
              {currentUser.roll_no && (
                <span className="text-xs font-bold bg-[#38bdf8]/15 text-[#38bdf8] px-2.5 py-0.5 rounded-full border border-[#38bdf8]/30">
                  Roll: {currentUser.roll_no}
                </span>
              )}
              {currentUser.nickname && (
                <span className="text-xs font-semibold text-[#888888]">
                  @{currentUser.nickname}
                </span>
              )}
            </div>

            <p className="text-xs mt-1" style={{ color: 'var(--bq-text-muted)' }}>
              Mobile: {currentUser.mobile || 'Not set'} &bull; Organization: {currentUser.organization_name}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsProfileModalOpen(true)}
            className="px-3.5 py-2.5 rounded-2xl border text-xs font-semibold text-[#cccccc] hover:text-white flex items-center space-x-1.5 transition-colors cursor-pointer"
            style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
          >
            <Edit className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>Edit Profile &amp; Photo</span>
          </button>

          <button
            onClick={() => setActiveView('test-list')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-[#38bdf8] hover:bg-[#0284c7] text-black text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>Take Exam Now</span>
          </button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Tests Attempted */}
        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Tests Attempted</span>
            <div className="w-9 h-9 rounded-xl bg-[#38bdf8]/10 flex items-center justify-center text-[#38bdf8]">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">
              {testsAttempted}
            </div>
            <div className="flex items-center text-xs font-semibold text-[#22c55e] mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              <span>Real-time database sync</span>
            </div>
          </div>
        </div>

        {/* Average Score */}
        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Average Score</span>
            <div className="w-9 h-9 rounded-xl bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e]">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">
              {avgScore}%
            </div>
            <div className="flex items-center text-xs font-semibold text-[#22c55e] mt-1">
              <span>Overall aggregate marks</span>
            </div>
          </div>
        </div>

        {/* Best Score */}
        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Best Score</span>
            <div className="w-9 h-9 rounded-xl bg-[#f59e0b]/10 flex items-center justify-center text-[#f59e0b]">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">
              {bestScore}
            </div>
            <div className="flex items-center text-xs font-semibold text-[#f59e0b] mt-1">
              <span>Personal all-time high</span>
            </div>
          </div>
        </div>

        {/* Total Marks Earned */}
        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Total Marks</span>
            <div className="w-9 h-9 rounded-xl bg-[#818cf8]/10 flex items-center justify-center text-[#818cf8]">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">
              {totalMarksEarned}
            </div>
            <div className="flex items-center text-xs font-semibold text-[#818cf8] mt-1">
              <span>Accumulated scorecard points</span>
            </div>
          </div>
        </div>

      </div>

      {/* Available Assessments Section */}
      <div 
        className="p-6 rounded-3xl border shadow-sm space-y-4 transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg text-white">Available Examinations</h3>
            <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
              Verify candidate roll number &amp; enter the proctored test hall
            </p>
          </div>
          <button
            onClick={() => setActiveView('test-list')}
            className="text-xs text-[#38bdf8] font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All Exams ({tests.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.slice(0, 4).map(test => (
            <div
              key={test.id}
              className="p-5 rounded-2xl border flex flex-col justify-between space-y-3 transition-all hover:border-[#38bdf8]/50"
              style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-[#38bdf8] uppercase text-[10px] tracking-wider">{test.category}</span>
                  <span className="text-[#888888] font-medium">{test.duration_minutes} Mins &bull; {test.questions.length} Qs</span>
                </div>
                <h4 className="font-bold text-sm text-white line-clamp-1">{test.title}</h4>
                <p className="text-xs line-clamp-2 mt-1" style={{ color: 'var(--bq-text-muted)' }}>{test.description}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--bq-border-subtle)' }}>
                <button
                  onClick={() => openShareModal(test)}
                  className="text-xs text-[#888888] hover:text-[#38bdf8] flex items-center space-x-1.5 cursor-pointer font-medium"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Exam</span>
                </button>

                <button
                  onClick={() => startTestAttempt(test)}
                  className="px-4 py-2 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-black text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer shadow-md"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>Start Exam</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Attribution Card at Bottom of Dashboard */}
      <div 
        className="p-4 rounded-2xl border flex items-center justify-between text-xs"
        style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-2 text-[#888888]">
          <span>BrainQuizs Portal Platform</span>
          <span>&bull;</span>
          <span>Role: <strong className="text-white capitalize">{currentUser.role}</strong></span>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-white">
          <span style={{ color: 'var(--bq-text-muted)' }}>Developed by</span>
          <span className="font-bold text-[#38bdf8]">
            Ashish Rathod (Ashu Banjara)
          </span>
        </div>
      </div>

    </div>
  );
};
