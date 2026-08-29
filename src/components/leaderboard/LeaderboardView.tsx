import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Trophy, 
  Medal, 
  Award, 
  Clock, 
  Sparkles, 
  Search, 
  Hash, 
  AtSign, 
  RotateCcw, 
  Share2, 
  Play, 
  Layers,
  Database,
  ArrowRight,
  UserCheck,
  CheckCircle2,
  Heart
} from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const { 
    leaderboard, 
    currentUser, 
    tests, 
    resetAllWebsiteData, 
    setActiveView,
    openShareModal,
    openCandidateModal,
    showToast
  } = useApp();

  const [selectedTestId, setSelectedTestId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter leaderboard
  const filteredEntries = leaderboard.filter(entry => {
    if (selectedTestId !== 'all' && entry.test_id !== selectedTestId) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = entry.name.toLowerCase().includes(q);
      const matchRoll = entry.roll_no?.toLowerCase().includes(q);
      const matchNick = entry.nickname?.toLowerCase().includes(q);
      if (!matchName && !matchRoll && !matchNick) return false;
    }
    return true;
  });

  const currentUserEntry = leaderboard.find(e => e.user_id === currentUser.id || e.is_current_user);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24">
      
      {/* Top Banner */}
      <div 
        className="p-6 sm:p-8 rounded-3xl border shadow-xl relative overflow-hidden transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f59e0b]/15 border border-[#f59e0b]/30 text-[#f59e0b] text-xs font-bold uppercase tracking-wider">
              <Trophy className="w-4 h-4 text-[#f59e0b]" />
              <span>Live Examination Podium Matrix</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              Candidate Leaderboard &amp; Rankings
            </h1>
            <p className="text-xs sm:text-sm max-w-xl leading-relaxed" style={{ color: 'var(--bq-text-muted)' }}>
              Real-time rankings computed from exam submissions. Tied ranks broken by: Higher Marks &rarr; Faster Completion Speed.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {tests.length > 0 && (
              <button
                onClick={() => openShareModal(tests[0])}
                className="px-4 py-2.5 rounded-2xl border text-xs font-semibold text-[#cccccc] hover:text-white flex items-center space-x-2 transition-colors cursor-pointer"
                style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
              >
                <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>Share Exam Link</span>
              </button>
            )}

            <button
              onClick={() => {
                if (window.confirm('Clear all mock/previous test attempts and start with a clean leaderboard for live exam conduct?')) {
                  resetAllWebsiteData();
                }
              }}
              className="px-4 py-2.5 rounded-2xl bg-[#ef4444]/10 hover:bg-[#ef4444]/20 border border-[#ef4444]/30 text-xs font-bold text-[#ef4444] flex items-center space-x-1.5 transition-colors cursor-pointer"
              title="Reset all test submissions"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Database</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div 
        className="p-4 sm:p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedTestId}
            onChange={(e) => setSelectedTestId(e.target.value)}
            className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none focus:border-[#38bdf8] transition-colors"
            style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
          >
            <option value="all">All Assessments Combined</option>
            {tests.map(t => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search candidate name or roll no (e.g. 4RB-39)..."
            className="pl-9 pr-4 py-2 rounded-xl border text-xs outline-none focus:border-[#38bdf8] w-full sm:w-72 transition-colors"
            style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)', color: 'var(--bq-text-primary)' }}
          />
        </div>
      </div>

      {/* Empty State when database is wiped for fresh exam conduct */}
      {filteredEntries.length === 0 ? (
        <div 
          className="p-12 rounded-3xl border text-center space-y-4"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
        >
          <div className="w-14 h-14 rounded-2xl bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] mx-auto">
            <Database className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">No Exam Submissions Yet</h3>
            <p className="text-xs max-w-md mx-auto" style={{ color: 'var(--bq-text-muted)' }}>
              Leaderboard is in clean mode. Conduct an exam or share an exam link with candidates to record real-time test attempts into the database.
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            {tests.length > 0 && (
              <>
                <button
                  onClick={() => openCandidateModal(tests[0])}
                  className="px-5 py-2.5 rounded-2xl bg-[#22c55e] hover:bg-[#16a34a] text-black font-bold text-xs flex items-center space-x-2 transition-all shadow-md cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>Start Test as Candidate</span>
                </button>
                <button
                  onClick={() => openShareModal(tests[0])}
                  className="px-4 py-2.5 rounded-2xl border text-xs font-semibold text-[#cccccc] hover:text-white flex items-center space-x-1.5 transition-colors cursor-pointer"
                  style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
                >
                  <Share2 className="w-4 h-4 text-[#38bdf8]" />
                  <span>Share Exam Link</span>
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Podium Top 3 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {filteredEntries.slice(0, 3).map((entry, i) => {
              const isGold = entry.rank === 1;
              const isSilver = entry.rank === 2;
              const isBronze = entry.rank === 3;

              return (
                <div
                  key={`${entry.user_id}-${entry.rank}`}
                  className={`p-6 rounded-3xl border flex flex-col items-center text-center relative transition-all shadow-md ${
                    isGold
                      ? 'border-[#f59e0b] ring-2 ring-[#f59e0b]/40'
                      : isSilver
                      ? 'border-[#cbd5e1]/60'
                      : 'border-[#b45309]/50'
                  }`}
                  style={{ backgroundColor: 'var(--bq-surface-1)' }}
                >
                  {/* Crown / Badge */}
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm mb-3 shadow-md ${
                    isGold
                      ? 'bg-gradient-to-tr from-amber-400 to-amber-500 text-black shadow-amber-500/30'
                      : isSilver
                      ? 'bg-gradient-to-tr from-slate-300 to-slate-400 text-black'
                      : 'bg-gradient-to-tr from-amber-600 to-amber-700 text-white'
                  }`}>
                    {isGold ? <Trophy className="w-5 h-5" /> : isSilver ? <Medal className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                  </div>

                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#38bdf8]/40 shadow-md mb-2"
                  />

                  <h3 className="font-heading font-bold text-sm text-white truncate w-full">
                    {entry.name}
                  </h3>
                  
                  {/* Candidate Roll & Nickname */}
                  <div className="flex items-center justify-center gap-1.5 mt-1 text-[11px]">
                    {entry.roll_no && (
                      <span className="font-bold text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-1.5 py-0.5 rounded">
                        Roll: {entry.roll_no}
                      </span>
                    )}
                    {entry.nickname && (
                      <span className="text-[#888888]">@{entry.nickname}</span>
                    )}
                  </div>

                  <p className="text-[11px] text-[#888888] truncate w-full mt-1">{entry.test_title}</p>

                  <div className="mt-3 pt-3 border-t border-white/5 w-full flex items-center justify-between text-xs">
                    <span className="font-bold text-[#22c55e] text-sm">{entry.percentage}%</span>
                    <span className="text-[#888888] text-[11px]">{entry.time_taken_seconds}s</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full Leaderboard Table */}
          <div 
            className="rounded-3xl border shadow-sm overflow-hidden"
            style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
          >
            <div className="p-4 sm:p-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--bq-border-subtle)' }}>
              <h3 className="font-heading font-bold text-sm text-white">Rankings Directory</h3>
              <span className="text-xs text-[#888888]">{filteredEntries.length} Ranked Candidates</span>
            </div>

            <div className="divide-y" style={{ borderColor: 'var(--bq-border-subtle)' }}>
              {filteredEntries.map(entry => {
                const isMe = entry.user_id === currentUser.id || entry.is_current_user;

                return (
                  <div
                    key={`${entry.user_id}-${entry.rank}`}
                    className={`p-4 sm:px-6 flex items-center justify-between transition-all ${
                      isMe
                        ? 'bg-[#38bdf8]/10 border-y border-[#38bdf8]/40'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <span className={`w-7 text-center font-bold text-xs ${
                        entry.rank === 1 ? 'text-[#f59e0b] font-extrabold text-sm' : entry.rank === 2 ? 'text-[#cbd5e1]' : entry.rank === 3 ? 'text-[#f59e0b]' : 'text-[#888888]'
                      }`}>
                        #{entry.rank}
                      </span>

                      <img
                        src={entry.avatar}
                        alt={entry.name}
                        className="w-10 h-10 rounded-xl object-cover border border-[#333333]"
                      />

                      <div>
                        <div className="flex items-center space-x-2">
                          <p className={`text-xs sm:text-sm font-bold ${isMe ? 'text-[#38bdf8]' : 'text-white'}`}>
                            {entry.name}
                          </p>
                          {entry.roll_no && (
                            <span className="text-[10px] font-bold text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-1.5 py-0.5 rounded">
                              {entry.roll_no}
                            </span>
                          )}
                          {entry.nickname && (
                            <span className="hidden sm:inline text-[11px] text-[#888888]">
                              @{entry.nickname}
                            </span>
                          )}
                          {isMe && (
                            <span className="text-[9px] font-extrabold bg-[#38bdf8] text-black px-1.5 py-0.5 rounded">
                              YOU
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#888888]">{entry.test_title}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 sm:space-x-6 text-right">
                      <div className="hidden sm:block">
                        <span className="text-xs text-[#888888] flex items-center justify-end gap-1">
                          <Clock className="w-3 h-3 text-[#888888]" />
                          {entry.time_taken_seconds}s
                        </span>
                        <span className="text-[10px] text-[#888888]">{entry.date}</span>
                      </div>

                      <div>
                        <span className="font-bold text-sm text-[#22c55e]">
                          {entry.percentage}%
                        </span>
                        <p className="text-[10px] text-[#888888]">{entry.score}/{entry.total_marks} marks</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Developer Attribution Card at Bottom */}
      <div 
        className="p-4 rounded-2xl border flex items-center justify-between text-xs"
        style={{ backgroundColor: 'var(--bq-surface-2)', borderColor: 'var(--bq-border)' }}
      >
        <div className="flex items-center space-x-2 text-[#888888]">
          <span>BrainQuizs Leaderboard Matrix</span>
          <span>&bull;</span>
          <span>Database State: <strong className="text-[#22c55e]">Synced</strong></span>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-white">
          <span style={{ color: 'var(--bq-text-muted)' }}>Developed by</span>
          <span className="font-bold text-[#38bdf8]">
            Ashish Rathod (Ashu Banjara)
          </span>
        </div>
      </div>

      {/* Sticky "You" Rank Row */}
      {currentUserEntry && (
        <div 
          className="fixed bottom-4 left-4 right-4 max-w-5xl mx-auto z-30 p-3.5 sm:px-6 rounded-2xl shadow-2xl border flex items-center justify-between animate-in slide-in-from-bottom-4"
          style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-primary)' }}
        >
          <div className="flex items-center space-x-3">
            <span className="w-7 text-center font-extrabold text-[#f59e0b] text-sm">
              #{currentUserEntry.rank}
            </span>
            <img
              src={currentUser.avatar}
              alt="You"
              className="w-9 h-9 rounded-xl object-cover border border-[#38bdf8]"
            />
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">
                Your Placement: Rank #{currentUserEntry.rank} &bull; {currentUser.name} {currentUser.roll_no ? `[${currentUser.roll_no}]` : ''}
              </p>
              <p className="text-[10px] text-[#888888]">{currentUserEntry.test_title}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="font-bold text-sm text-[#22c55e]">{currentUserEntry.percentage}%</span>
              <p className="text-[10px] text-[#888888]">{currentUserEntry.time_taken_seconds}s</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
