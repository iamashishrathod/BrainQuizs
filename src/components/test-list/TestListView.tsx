import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Play, 
  Clock, 
  Award, 
  HelpCircle, 
  Search, 
  Filter, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck,
  Plus,
  Share2,
  Hash,
  Layers,
  ArrowRight,
  Heart
} from 'lucide-react';

export const TestListView: React.FC = () => {
  const { 
    tests, 
    attempts, 
    currentUser, 
    startTestAttempt, 
    setSelectedAttemptForReview, 
    setActiveView,
    openShareModal
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Computer Science', 'Mathematics', 'Physics', 'General'];

  const filteredTests = tests.filter(test => {
    if (selectedCategory !== 'All' && test.category !== selectedCategory) return false;
    if (searchQuery && !test.title.toLowerCase().includes(searchQuery.toLowerCase()) && !test.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div 
        className="p-6 rounded-3xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              Assigned Assessments &amp; Exam Banks
            </h1>
            <span className="text-xs font-bold bg-[#38bdf8]/15 text-[#38bdf8] px-2.5 py-0.5 rounded-full border border-[#38bdf8]/30">
              {currentUser.department || 'Enrolled'}
            </span>
          </div>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--bq-text-muted)' }}>
            Timed curriculum evaluations with candidate roll verification, anti-cheat deterrence, and shareable exam links.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {currentUser.role !== 'student' && (
            <button
              onClick={() => setActiveView('builder')}
              className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#38bdf8] to-[#2563eb] text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/20 hover:scale-102 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Exam (50 Qs)</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div 
        className="p-4 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#38bdf8] text-black shadow-sm'
                  : 'text-[#888888] hover:text-white'
              }`}
              style={selectedCategory !== cat ? { backgroundColor: 'var(--bq-surface-2)' } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exam title or topic..."
            className="pl-9 pr-4 py-2 rounded-xl border text-xs outline-none focus:border-[#38bdf8] w-full sm:w-64 transition-colors"
            style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
          />
        </div>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTests.map(test => {
          const userAttempt = attempts.find(a => a.test_id === test.id && a.user_id === currentUser.id);
          const isTaken = !!userAttempt;

          return (
            <div
              key={test.id}
              className="rounded-3xl border shadow-sm hover:border-[#38bdf8]/60 transition-all flex flex-col justify-between overflow-hidden group"
              style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#38bdf8]/15 text-[#38bdf8] px-2.5 py-0.5 rounded-full border border-[#38bdf8]/30">
                    {test.category}
                  </span>
                  {test.negative_marking_ratio > 0 ? (
                    <span className="text-[10px] font-bold text-[#f43f5e] bg-[#f43f5e]/15 px-2.5 py-0.5 rounded-full border border-[#f43f5e]/30">
                      -{(test.negative_marking_ratio * 100).toFixed(0)}% Penalty
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-[#22c55e] bg-[#22c55e]/15 px-2.5 py-0.5 rounded-full border border-[#22c55e]/30">
                      No Penalty
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-bold text-base text-white line-clamp-1 group-hover:text-[#38bdf8] transition-colors">
                  {test.title}
                </h3>
                <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: 'var(--bq-text-muted)' }}>
                  {test.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-[#888888]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
                    {test.duration_minutes} mins
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#22c55e]" />
                    {test.questions.length} questions
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#f59e0b]" />
                    {test.total_marks} marks
                  </span>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div 
                className="p-4 border-t flex items-center justify-between"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border-subtle)' }}
              >
                <button
                  onClick={() => openShareModal(test)}
                  className="text-xs text-[#888888] hover:text-[#38bdf8] flex items-center space-x-1.5 font-medium cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>

                {isTaken ? (
                  <button
                    onClick={() => {
                      setSelectedAttemptForReview(userAttempt);
                      setActiveView('review');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#22c55e]/15 hover:bg-[#22c55e]/25 text-[#22c55e] border border-[#22c55e]/40 text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Review ({userAttempt.percentage}%)</span>
                  </button>
                ) : (
                  <button
                    onClick={() => startTestAttempt(test)}
                    className="px-4 py-2 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-black text-xs font-bold flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-black" />
                    <span>Start Exam</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Developer Attribution Card at Bottom */}
      <div 
        className="p-4 rounded-2xl border flex items-center justify-between text-xs"
        style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-2 text-[#888888]">
          <span>BrainQuizs Exam Repository</span>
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
