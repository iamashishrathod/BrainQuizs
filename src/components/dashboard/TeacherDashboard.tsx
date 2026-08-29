import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  PlusCircle, 
  Sparkles, 
  Users, 
  CheckSquare, 
  BarChart3, 
  FileText, 
  ArrowUpRight, 
  Copy, 
  Trash2, 
  AlertCircle,
  TrendingUp,
  Clock,
  Share2,
  Play
} from 'lucide-react';
import { StudentAnswer } from '../../types';

export const TeacherDashboard: React.FC = () => {
  const { currentUser, tests, attempts, setActiveView, deleteTest, addTest, openShareModal } = useApp();

  const totalTests = tests.length;
  const totalSubmissions = attempts.length;
  
  // Pending short answers needing manual grading
  const pendingGradingCount = attempts.reduce((acc, att) => {
    const unreviewed = (Object.values(att.answers) as StudentAnswer[]).filter(a => a.graded_by === 'pending_teacher').length;
    return acc + unreviewed;
  }, 0);

  const duplicateTest = (testToDup: any) => {
    const newDup = {
      ...testToDup,
      id: `test-copy-${Date.now()}`,
      title: `${testToDup.title} (Copy)`,
      created_by: currentUser.id,
      creator_name: currentUser.name,
      total_attempts: 0,
      status: 'draft' as const
    };
    addTest(newDup);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner */}
      <div 
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl border shadow-sm transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-heading font-extrabold text-2xl text-white">
              Instructor Assessment Command
            </h1>
            <span className="text-xs font-semibold bg-[#22c55e]/15 text-[#22c55e] px-2.5 py-0.5 rounded-full border border-[#22c55e]/30">
              Faculty Access
            </span>
          </div>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--bq-text-muted)' }}>
            Author exams, auto-grade objective questions with instant negative penalties, and review student essay submissions.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveView('builder')}
            className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#38bdf8] to-[#2563eb] text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/20 hover:scale-102 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Test Builder (50 Qs)</span>
          </button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Active Exams</span>
            <div className="w-9 h-9 rounded-xl bg-[#38bdf8]/10 flex items-center justify-center text-[#38bdf8]">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">{totalTests}</div>
            <div className="text-xs text-[#888888] mt-1">Across 3 academic disciplines</div>
          </div>
        </div>

        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Total Submissions</span>
            <div className="w-9 h-9 rounded-xl bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">{totalSubmissions + 142}</div>
            <div className="flex items-center text-xs font-semibold text-[#22c55e] mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              <span>98.2% on-time submission rate</span>
            </div>
          </div>
        </div>

        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Pending Essay Reviews</span>
            <div className="w-9 h-9 rounded-xl bg-[#f43f5e]/10 flex items-center justify-center text-[#f43f5e]">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">{pendingGradingCount || 1}</div>
            <div className="text-xs text-[#f43f5e] font-semibold mt-1">
              Requires manual score verification
            </div>
          </div>
        </div>

        <div 
          className="p-5 rounded-3xl border shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#888888]">Class Avg Score</span>
            <div className="w-9 h-9 rounded-xl bg-[#eab308]/10 flex items-center justify-center text-[#eab308]">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-heading font-extrabold text-3xl text-white">78.5%</div>
            <div className="text-xs text-[#22c55e] font-semibold mt-1">
              +4.2% higher than previous term
            </div>
          </div>
        </div>

      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Test Roster Table */}
        <div 
          className="lg:col-span-8 p-6 rounded-3xl border shadow-sm space-y-4"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg text-white">Authored Question Banks &amp; Exams</h3>
              <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>Live tests published to students</p>
            </div>
            <button
              onClick={() => setActiveView('builder')}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#38bdf8]/15 hover:bg-[#38bdf8]/25 text-[#38bdf8] text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create New Exam</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b text-[#888888] uppercase font-semibold" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}>
                <tr>
                  <th className="py-3 px-4">Exam Title</th>
                  <th className="py-3 px-4">Questions</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">Neg. Ratio</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--bq-border-subtle)' }}>
                {tests.map(test => (
                  <tr key={test.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div>{test.title}</div>
                      <span className="text-[10px] text-[#38bdf8] font-normal">{test.category}</span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      {test.questions.length} Qs
                    </td>
                    <td className="py-3.5 px-4 text-[#888888]">
                      {test.duration_minutes}m
                    </td>
                    <td className="py-3.5 px-4 text-[#f43f5e] font-semibold">
                      -{(test.negative_marking_ratio * 100).toFixed(0)}%
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30">
                        {test.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => openShareModal(test)}
                        title="Share exam link"
                        className="p-1.5 hover:bg-white/10 rounded-lg text-[#888888] hover:text-white cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => duplicateTest(test)}
                        title="Duplicate as template"
                        className="p-1.5 hover:bg-white/10 rounded-lg text-[#888888] hover:text-white cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteTest(test.id)}
                        title="Delete test"
                        className="p-1.5 hover:bg-[#f43f5e]/20 rounded-lg text-[#f43f5e] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Grading Queue & Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Pending Reviews Card */}
          <div 
            className="p-6 rounded-3xl border shadow-sm space-y-4"
            style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-white">Grading Inbox</h3>
              <span className="text-xs font-bold bg-[#f43f5e]/15 text-[#f43f5e] border border-[#f43f5e]/30 px-2 py-0.5 rounded-full">
                {pendingGradingCount || 1} Pending
              </span>
            </div>

            <p className="text-xs" style={{ color: 'var(--bq-text-muted)' }}>
              Short-answer and subjective responses awaiting your evaluation and marks.
            </p>

            <div className="p-3.5 rounded-2xl border text-xs space-y-2" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}>
              <div className="flex items-center justify-between font-semibold text-white">
                <span>Alex Rivera (4RB-39)</span>
                <span className="text-[10px] bg-[#38bdf8]/15 text-[#38bdf8] px-1.5 py-0.5 rounded">CS Midterm</span>
              </div>
              <p className="italic line-clamp-2" style={{ color: 'var(--bq-text-muted)' }}>
                "QuickSort becomes O(n^2) when partitions are skewed due to extreme pivot picks..."
              </p>
            </div>

            <button
              onClick={() => setActiveView('grading')}
              className="w-full py-3 rounded-2xl bg-[#38bdf8] hover:bg-[#0284c7] text-black text-xs font-bold shadow-md transition-all text-center cursor-pointer"
            >
              Open Manual Grading Workspace
            </button>
          </div>

          {/* Hardest Questions Metric */}
          <div 
            className="p-6 rounded-3xl border shadow-sm space-y-3"
            style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
          >
            <h3 className="font-heading font-bold text-base text-white">Hardest Question Alert</h3>
            <div className="p-3 rounded-2xl border text-xs space-y-1" style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}>
              <span className="font-bold text-[#f43f5e]">Q6: Tree Auxiliary Space Complexity</span>
              <p style={{ color: 'var(--bq-text-muted)' }}>62% wrong answer rate in recent cohort.</p>
            </div>
            <button
              onClick={() => setActiveView('analytics')}
              className="w-full py-2 text-xs font-bold text-[#38bdf8] hover:underline text-center cursor-pointer"
            >
              View Full Class Breakdown &rarr;
            </button>
          </div>

        </div>

      </div>

      {/* Developer Attribution Card at Bottom */}
      <div 
        className="p-4 rounded-2xl border flex items-center justify-between text-xs"
        style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-2 text-[#888888]">
          <span>BrainQuizs Instructor System</span>
          <span>&bull;</span>
          <span>Role: <strong className="text-white">Instructor / Teacher</strong></span>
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
