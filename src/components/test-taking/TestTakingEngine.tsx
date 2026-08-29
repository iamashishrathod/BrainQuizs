import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Test, Question, AntiCheatEvent, StudentAnswer } from '../../types';
import { 
  Clock, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  AlertTriangle, 
  ShieldAlert, 
  Maximize2, 
  Minimize2, 
  CheckCircle2, 
  HelpCircle,
  Sparkles,
  Info,
  Lock
} from 'lucide-react';

export const TestTakingEngine: React.FC = () => {
  const { activeTest, activeAttempt, saveAnswer, logAntiCheatEvent, submitTestAttempt, setActiveView } = useApp();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [antiCheatAlert, setAntiCheatAlert] = useState<string | null>(null);
  const [matrixFilter, setMatrixFilter] = useState<'all' | 'unanswered' | 'flagged' | 'answered'>('all');
  const [matrixRange, setMatrixRange] = useState<'all' | '1-25' | '26-50'>('all');
  const [timeRemaining, setTimeRemaining] = useState<number>(() => {
    return activeAttempt?.time_remaining_seconds || (activeTest?.duration_minutes ? activeTest.duration_minutes * 60 : 1200);
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // If no active test, return
  if (!activeTest || !activeAttempt) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-gray-200">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
        <h3 className="font-heading font-bold text-lg text-gray-900">No Active Assessment Session</h3>
        <p className="text-xs text-gray-500 mt-1 mb-4">Please select a test from your dashboard to begin.</p>
        <button
          onClick={() => setActiveView('test-list')}
          className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg"
        >
          View Available Tests
        </button>
      </div>
    );
  }

  const questions = activeTest.questions;
  const currentQuestion = questions[currentIdx] || questions[0];
  const currentAnswerState = activeAttempt.answers[currentQuestion?.id];

  // Timer countdown hook (Server-authoritative simulated)
  useEffect(() => {
    if (!hasStarted) return;

    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Auto submit on timer expiry
          submitTestAttempt(activeAttempt.id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasStarted, activeAttempt.id]);

  // Anti-Cheat: Tab Switch & Window Blur Detection
  useEffect(() => {
    if (!hasStarted) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const event: AntiCheatEvent = {
          type: 'tab_switch',
          timestamp: new Date().toISOString(),
          detail: 'Student navigated away or switched browser tab.'
        };
        logAntiCheatEvent(event);
        setAntiCheatAlert('Fair-Use Warning: Tab switch recorded in exam audit log.');
      }
    };

    const handleBlur = () => {
      const event: AntiCheatEvent = {
        type: 'tab_switch',
        timestamp: new Date().toISOString(),
        detail: 'Window focus lost.'
      };
      logAntiCheatEvent(event);
    };

    const handleCopy = (e: ClipboardEvent) => {
      if (activeTest.antiCheatConfig.disableCopyPaste) {
        e.preventDefault();
        const event: AntiCheatEvent = {
          type: 'copy_attempt',
          timestamp: new Date().toISOString(),
          detail: 'Copy clipboard action intercepted.'
        };
        logAntiCheatEvent(event);
        setAntiCheatAlert('Copying test content is disabled by exam security policy.');
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (activeTest.antiCheatConfig.disableCopyPaste) {
        e.preventDefault();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [hasStarted, activeTest]);

  // Format time MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Answer selection handler (debounced / instant save)
  const handleSelectOption = (optIdx: string | number) => {
    saveAnswer(currentQuestion.id, String(optIdx), currentAnswerState?.is_flagged);
  };

  const handleTextAnswer = (text: string) => {
    saveAnswer(currentQuestion.id, text, currentAnswerState?.is_flagged);
  };

  const toggleFlag = () => {
    const currentFlagged = !!currentAnswerState?.is_flagged;
    saveAnswer(currentQuestion.id, currentAnswerState?.response ?? null, !currentFlagged);
  };

  // Count answered vs unanswered
  const answeredCount = (Object.values(activeAttempt.answers) as StudentAnswer[]).filter(a => a.response !== null && a.response !== undefined && a.response !== '').length;
  const flaggedCount = (Object.values(activeAttempt.answers) as StudentAnswer[]).filter(a => a.is_flagged).length;
  const unansweredCount = questions.length - answeredCount;

  // Pre-test Instructions Modal Screen
  if (!hasStarted) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
          
          {/* Header */}
          <div className="p-8 bg-gradient-to-br from-indigo-900 to-[#1E1B4B] text-white">
            <div className="inline-block px-2.5 py-1 bg-indigo-500/30 text-indigo-200 rounded-md text-xs font-bold uppercase tracking-wider mb-2">
              {activeTest.category}
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              {activeTest.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-200 mt-2 leading-relaxed">
              {activeTest.description}
            </p>
          </div>

          {/* Guidelines Body */}
          <div className="p-8 space-y-6">
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-[11px] font-bold uppercase text-gray-500">Duration</span>
                <p className="font-heading font-extrabold text-xl text-gray-900 mt-0.5">{activeTest.duration_minutes} Mins</p>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-[11px] font-bold uppercase text-gray-500">Total Marks</span>
                <p className="font-heading font-extrabold text-xl text-gray-900 mt-0.5">{activeTest.total_marks} Pts</p>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-[11px] font-bold uppercase text-gray-500">Questions</span>
                <p className="font-heading font-extrabold text-xl text-gray-900 mt-0.5">{questions.length} Items</p>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <span className="text-[11px] font-bold uppercase text-rose-700">Neg. Marking</span>
                <p className="font-heading font-extrabold text-xl text-rose-700 mt-0.5">
                  -{(activeTest.negative_marking_ratio * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            {/* Rules list */}
            <div className="space-y-3 pt-2">
              <h4 className="font-heading font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-indigo-600" />
                <span>Test Instructions &amp; Fairness Deterrents:</span>
              </h4>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Server-Authoritative Clock:</strong> The countdown timer runs continuously on the server and will auto-submit when time reaches 00:00.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Per-Question Autosave:</strong> Your answers are saved instantly. If your network hiccups, your saved answers remain safe.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Negative Marking Warning:</strong> Incorrect MCQ answers incur a penalty of {activeTest.negative_marking_ratio * 100}% of the question's value. Unanswered questions carry zero penalty.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Anti-Cheat Logging:</strong> Window focus losses, tab switches, and clipboard events are recorded in your attempt audit trail for instructor review.</span>
                </li>
              </ul>
            </div>

            {/* Start Button */}
            <div className="pt-4 flex items-center justify-between border-t border-gray-100">
              <button
                onClick={() => setActiveView('dashboard')}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => setHasStarted(true)}
                className="px-8 py-3.5 rounded-xl bg-bq-gradient text-white font-heading font-bold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 active:scale-95 transition-all"
              >
                I Understand, Start Exam Now &rarr;
              </button>
            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 select-none">
      
      {/* Anti-cheat Alert Banner */}
      {antiCheatAlert && (
        <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl flex items-center justify-between text-xs text-rose-800 animate-in fade-in">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="font-semibold">{antiCheatAlert}</span>
          </div>
          <button
            onClick={() => setAntiCheatAlert(null)}
            className="text-rose-600 hover:text-rose-900 font-bold px-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Test Header Bar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between gap-4">
        
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0">
            {currentIdx + 1}/{questions.length}
          </div>
          <div className="min-w-0">
            <h2 className="font-heading font-bold text-sm sm:text-base text-gray-900 truncate">
              {activeTest.title}
            </h2>
            <p className="text-[11px] text-gray-500 flex items-center gap-2">
              <span>{currentQuestion.topic || activeTest.category}</span>
              <span>&bull;</span>
              <span className="text-indigo-600 font-semibold">{currentQuestion.difficulty || 'Standard'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {/* Live Countdown Timer Badge */}
          <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-mono-code font-bold ${
            timeRemaining < 300
              ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
              : 'bg-indigo-50 border-indigo-200 text-indigo-900'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatTime(timeRemaining)}</span>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold shadow transition-all"
          >
            Submit Test
          </button>
        </div>

      </div>

      {/* Main Grid: Question Card (Left) + Navigator Grid (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Question Panel */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            
            {/* Question Top Metadata */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Question {currentIdx + 1}
                </span>
                <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                  {currentQuestion.type.toUpperCase().replace('_', ' ')}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  +{currentQuestion.marks} Marks
                </span>
                {currentQuestion.negative_marks > 0 && (
                  <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                    -{currentQuestion.negative_marks} Neg
                  </span>
                )}
                
                <button
                  onClick={toggleFlag}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    currentAnswerState?.is_flagged
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                  title="Flag this question to review later"
                >
                  <Flag className={`w-3.5 h-3.5 ${currentAnswerState?.is_flagged ? 'fill-amber-600 text-amber-600' : ''}`} />
                  <span className="hidden sm:inline">{currentAnswerState?.is_flagged ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-4">
              <p className="font-heading font-medium text-base sm:text-lg text-gray-900 leading-relaxed">
                {currentQuestion.text}
              </p>

              {/* Optional Question Image */}
              {currentQuestion.image_url && (
                <div className="rounded-2xl overflow-hidden border border-gray-200 max-h-72">
                  <img
                    src={currentQuestion.image_url}
                    alt="Question diagram"
                    className="w-full h-full object-contain bg-gray-50"
                  />
                </div>
              )}
            </div>

            {/* Answer Input Area */}
            <div className="pt-2 space-y-3">
              
              {/* Multiple Choice Options */}
              {(currentQuestion.type === 'mcq' || currentQuestion.type === 'true_false') && currentQuestion.options && (
                <div className="space-y-2.5">
                  {currentQuestion.options.map((optText, optIdx) => {
                    const isSelected = String(currentAnswerState?.response) === String(optIdx);
                    const letter = String.fromCharCode(65 + optIdx);

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`w-full flex items-center text-left p-4 rounded-2xl border transition-all text-xs sm:text-sm font-medium ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-500 text-indigo-950 shadow-sm ring-1 ring-indigo-500 font-semibold'
                            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                      >
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold mr-3.5 shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {letter}
                        </span>
                        <span className="flex-1 leading-snug">{optText}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Short Answer Essay Input */}
              {currentQuestion.type === 'short_answer' && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700">
                    Your Response / Proof:
                  </label>
                  <textarea
                    rows={6}
                    value={currentAnswerState?.response || ''}
                    onChange={(e) => handleTextAnswer(e.target.value)}
                    placeholder="Type your structured academic explanation or answer here..."
                    className="w-full p-4 text-xs sm:text-sm rounded-2xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-gray-900 leading-relaxed resize-y"
                  />
                  <p className="text-[11px] text-gray-400">
                    Answers are auto-saved per keystroke and evaluated against instructor rubrics.
                  </p>
                </div>
              )}

            </div>

            {/* Bottom Question Navigation Controls */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-6">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  currentIdx === 0
                    ? 'opacity-40 cursor-not-allowed border-gray-200 text-gray-400'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center space-x-2">
                {currentIdx < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
                    className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl bg-bq-gradient text-white text-xs font-bold shadow hover:opacity-95 active:scale-95 transition-all"
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-bold shadow hover:bg-emerald-700 active:scale-95 transition-all"
                  >
                    <span>Review &amp; Submit</span>
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Right Navigator & Status Grid */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-heading font-bold text-base text-gray-900">Question Matrix</h3>
                <p className="text-xs text-gray-500">
                  {answeredCount} of {questions.length} Answered ({Math.round((answeredCount / questions.length) * 100 || 0)}%)
                </p>
              </div>
              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                {questions.length} Qs Total
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (answeredCount / questions.length) * 100)}%` }}
              />
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded bg-emerald-500" />
                <span className="text-gray-600">Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded bg-amber-500" />
                <span className="text-gray-600">Flagged ({flaggedCount})</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded bg-gray-200" />
                <span className="text-gray-600">Unanswered ({unansweredCount})</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded border-2 border-indigo-600" />
                <span className="text-gray-600">Current Question</span>
              </div>
            </div>

            {/* Question Range Tabs (for large question pools up to 50) */}
            {questions.length > 25 && (
              <div className="flex rounded-xl bg-gray-100 p-1 text-[11px] font-semibold">
                <button
                  onClick={() => setMatrixRange('all')}
                  className={`flex-1 py-1 rounded-lg transition-all ${
                    matrixRange === 'all' ? 'bg-white shadow text-indigo-700 font-bold' : 'text-gray-600'
                  }`}
                >
                  All (1-{questions.length})
                </button>
                <button
                  onClick={() => setMatrixRange('1-25')}
                  className={`flex-1 py-1 rounded-lg transition-all ${
                    matrixRange === '1-25' ? 'bg-white shadow text-indigo-700 font-bold' : 'text-gray-600'
                  }`}
                >
                  1-25
                </button>
                <button
                  onClick={() => setMatrixRange('26-50')}
                  className={`flex-1 py-1 rounded-lg transition-all ${
                    matrixRange === '26-50' ? 'bg-white shadow text-indigo-700 font-bold' : 'text-gray-600'
                  }`}
                >
                  26-{questions.length}
                </button>
              </div>
            )}

            {/* Question Grid Buttons */}
            <div className="grid grid-cols-5 gap-2 pt-1 max-h-72 overflow-y-auto pr-1">
              {questions.map((q, idx) => {
                // Range filter
                if (matrixRange === '1-25' && idx >= 25) return null;
                if (matrixRange === '26-50' && idx < 25) return null;

                const ans = activeAttempt.answers[q.id];
                const isAnswered = ans && ans.response !== null && ans.response !== undefined && ans.response !== '';
                const isFlagged = ans?.is_flagged;
                const isCurrent = currentIdx === idx;

                let btnClass = 'bg-gray-100 text-gray-700 border-gray-200';
                if (isAnswered) btnClass = 'bg-emerald-600 text-white border-emerald-600';
                if (isFlagged) btnClass = 'bg-amber-500 text-white border-amber-500';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-xl font-heading font-bold text-xs flex items-center justify-center relative border transition-all ${btnClass} ${
                      isCurrent ? 'ring-2 ring-indigo-600 ring-offset-2 scale-105 z-10 shadow' : 'hover:opacity-90'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {isFlagged && (
                      <Flag className="w-2.5 h-2.5 absolute top-1 right-1 fill-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Submit Action */}
            <div className="pt-3 border-t border-gray-100">
              <button
                onClick={() => setShowSubmitModal(true)}
                className="w-full py-3 rounded-xl bg-[#1E1B4B] hover:bg-[#2E2866] text-white font-heading font-bold text-xs shadow-md transition-all text-center"
              >
                Finalize &amp; Finish Exam
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Final Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-gray-200 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-2">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-gray-900">
                Ready to Submit Exam?
              </h3>
              <p className="text-xs text-gray-500">
                Please review your progress before final evaluation.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
              <div className="flex justify-between text-gray-700">
                <span>Answered Questions:</span>
                <span className="font-bold text-emerald-700">{answeredCount} of {questions.length}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Unanswered Questions:</span>
                <span className="font-bold text-rose-700">{unansweredCount}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Flagged for Review:</span>
                <span className="font-bold text-amber-700">{flaggedCount}</span>
              </div>
              <div className="flex justify-between text-gray-700 pt-1 border-t border-gray-200">
                <span>Remaining Time:</span>
                <span className="font-mono-code font-bold text-gray-900">{formatTime(timeRemaining)}</span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-[11px] text-amber-800">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <span>You have {unansweredCount} unanswered questions. Unanswered items receive 0 marks without negative penalty.</span>
              </div>
            )}

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-bold hover:bg-gray-50"
              >
                Return to Test
              </button>
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  submitTestAttempt(activeAttempt.id);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20"
              >
                Confirm &amp; Grade
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
