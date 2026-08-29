import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { TestAttempt, Question } from '../../types';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Trophy, 
  Sparkles, 
  Clock, 
  Award, 
  Printer, 
  ArrowRight, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Brain,
  ShieldCheck
} from 'lucide-react';

export const TestResultView: React.FC = () => {
  const { selectedAttemptForReview, attempts, tests, setActiveView } = useApp();
  const [activeExplainQId, setActiveExplainQId] = useState<string | null>(null);
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [loadingExplain, setLoadingExplain] = useState<string | null>(null);
  const [expandedQId, setExpandedQId] = useState<string | null>(null);
  const [resultFilter, setResultFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');
  const [expandAll, setExpandAll] = useState(false);

  const attempt: TestAttempt | undefined = selectedAttemptForReview || attempts[0];
  const targetTest = tests.find(t => t.id === attempt?.test_id);

  // Trigger celebration confetti for strong scores (>= 75%)
  useEffect(() => {
    if (attempt && (attempt.percentage || 0) >= 75) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [attempt]);

  if (!attempt) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-gray-200">
        <p className="text-gray-600">No test result selected for review.</p>
        <button
          onClick={() => setActiveView('dashboard')}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const scorePct = attempt.percentage || Number(((attempt.score / attempt.total_marks) * 100).toFixed(1));
  const questions: Question[] = targetTest?.questions || [];

  const handleAskAITutor = async (q: Question) => {
    const ansState = attempt.answers[q.id];
    setLoadingExplain(q.id);
    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: q.text,
          studentAnswer: ansState?.response ?? 'No answer provided',
          correctAnswer: q.correct_answer,
          explanation: q.explanation || ''
        })
      });
      const data = await res.json();
      if (data.feedback) {
        setAiExplanations(prev => ({ ...prev, [q.id]: data.feedback }));
      }
    } catch (err) {
      console.error('Error fetching AI explanation:', err);
    } finally {
      setLoadingExplain(null);
    }
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (scorePct / 100) * circumference;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      
      {/* Result Hero Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Circular Score Ring */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="stroke-gray-100"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="stroke-[#16A34A] transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-heading font-extrabold text-3xl text-gray-900 leading-none">
                  {scorePct}%
                </span>
                <span className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                  Final Score
                </span>
              </div>
            </div>

            <div className="mt-3 text-center">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                scorePct >= 75 ? 'bg-emerald-100 text-emerald-800' : scorePct >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {scorePct >= 85 ? 'Outstanding Mastery' : scorePct >= 70 ? 'Proficient' : 'Needs Practice'}
              </span>
            </div>
          </div>

          {/* Test Meta & Metrics */}
          <div className="md:col-span-8 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Evaluation Report</span>
              <h1 className="font-heading font-extrabold text-2xl text-gray-900 mt-0.5">
                {attempt.test_title}
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Candidate: <strong className="text-gray-800">{attempt.student_name}</strong> &bull; Completed on {attempt.submitted_at?.split('T')[0] || '2026-08-28'}
              </p>
            </div>

            {/* Metrics Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-[10px] uppercase font-bold text-gray-400">Total Marks</span>
                <p className="font-heading font-bold text-base text-gray-900 mt-0.5">
                  {attempt.score} / {attempt.total_marks}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800">
                <span className="text-[10px] uppercase font-bold">Correct</span>
                <p className="font-heading font-bold text-base mt-0.5">
                  {attempt.correct_count ?? 5} Items
                </p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-800">
                <span className="text-[10px] uppercase font-bold">Incorrect</span>
                <p className="font-heading font-bold text-base mt-0.5">
                  {attempt.incorrect_count ?? 1} Items
                </p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-700">
                <span className="text-[10px] uppercase font-bold">Time Taken</span>
                <p className="font-heading font-bold text-base font-mono-code mt-0.5">
                  {Math.floor((attempt.time_taken_seconds || 890) / 60)}m {(attempt.time_taken_seconds || 890) % 60}s
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setActiveView('leaderboard')}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#1E1B4B] hover:bg-[#2E2866] text-white text-xs font-bold shadow transition-all"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>View Topper Board Rank</span>
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold shadow-sm transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Certificate</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Anti-Cheat Audit Summary Card */}
      {attempt.antiCheatLogs && attempt.antiCheatLogs.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start space-x-3 text-xs text-amber-900">
          <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Anti-Cheat Audit Log recorded:</span>
            <p className="text-amber-800 mt-0.5">
              {attempt.antiCheatLogs.length} session event(s) logged during test delivery (e.g. window blur or focus change). Evaluated under low-stakes classroom fairness protocol.
            </p>
          </div>
        </div>
      )}

      {/* Detailed Question Review & AI Explainer */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200">
          <div>
            <h3 className="font-heading font-bold text-lg text-gray-900">
              Question-by-Question Solution Breakdown ({questions.length} Questions)
            </h3>
            <p className="text-xs text-gray-500">
              Click any question to view step-by-step reasoning and AI tutor feedback
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setExpandAll(!expandAll)}
              className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700"
            >
              {expandAll ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Filters and Question Navigator */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex rounded-xl bg-gray-100 p-1 text-xs font-semibold">
              <button
                onClick={() => setResultFilter('all')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  resultFilter === 'all' ? 'bg-white text-indigo-700 font-bold shadow-xs' : 'text-gray-600'
                }`}
              >
                All ({questions.length})
              </button>
              <button
                onClick={() => setResultFilter('correct')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  resultFilter === 'correct' ? 'bg-white text-emerald-700 font-bold shadow-xs' : 'text-gray-600'
                }`}
              >
                Correct ({attempt.correct_count})
              </button>
              <button
                onClick={() => setResultFilter('incorrect')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  resultFilter === 'incorrect' ? 'bg-white text-rose-700 font-bold shadow-xs' : 'text-gray-600'
                }`}
              >
                Incorrect ({attempt.incorrect_count})
              </button>
              <button
                onClick={() => setResultFilter('unanswered')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  resultFilter === 'unanswered' ? 'bg-white text-amber-700 font-bold shadow-xs' : 'text-gray-600'
                }`}
              >
                Unanswered ({attempt.unanswered_count})
              </button>
            </div>
          </div>

          {/* Jump Matrix Pills for up to 50 questions */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100 max-h-24 overflow-y-auto">
            {questions.map((q, idx) => {
              const ansState = attempt.answers[q.id];
              const isCorrect = ansState?.is_correct;
              const hasAnswer = ansState?.response !== null && ansState?.response !== undefined && ansState?.response !== '';

              let pillColor = 'bg-gray-100 text-gray-700 border-gray-200';
              if (isCorrect === true) pillColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
              else if (isCorrect === false) pillColor = 'bg-rose-50 text-rose-700 border-rose-200';
              else if (!hasAnswer) pillColor = 'bg-amber-50 text-amber-700 border-amber-200';

              return (
                <a
                  key={q.id}
                  href={`#result-q-${idx}`}
                  className={`w-7 h-7 rounded-lg text-xs font-mono-code font-bold flex items-center justify-center border transition-all hover:scale-105 ${pillColor}`}
                  title={`Jump to Question ${idx + 1}`}
                >
                  {idx + 1}
                </a>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {questions.map((q, idx) => {
            const ansState = attempt.answers[q.id];
            const isCorrect = ansState?.is_correct;
            const marksAwarded = ansState?.marks_awarded ?? 0;
            const isExpanded = expandAll || expandedQId === q.id || (expandedQId === null && idx === 0);

            // Apply filter
            if (resultFilter === 'correct' && isCorrect !== true) return null;
            if (resultFilter === 'incorrect' && isCorrect !== false) return null;
            if (resultFilter === 'unanswered' && (ansState?.response !== null && ansState?.response !== undefined && ansState?.response !== '')) return null;

            return (
              <div
                key={q.id}
                id={`result-q-${idx}`}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all scroll-mt-24"
              >
                
                {/* Collapsible header */}
                <div
                  onClick={() => setExpandedQId(isExpanded ? null : q.id)}
                  className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/80 transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                      isCorrect === true
                        ? 'bg-emerald-100 text-emerald-700'
                        : isCorrect === false
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {isCorrect === true ? <CheckCircle2 className="w-4 h-4" /> : isCorrect === false ? <XCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-gray-400">Q{idx + 1}</span>
                        <span className="text-[10px] font-bold uppercase bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                          {q.topic || 'General'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate mt-0.5">
                        {q.text}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0 ml-3">
                    <span className={`font-mono-code font-bold text-xs ${
                      marksAwarded > 0 ? 'text-emerald-700' : marksAwarded < 0 ? 'text-rose-700' : 'text-gray-500'
                    }`}>
                      {marksAwarded > 0 ? `+${marksAwarded}` : marksAwarded} / {q.marks} pts
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="p-5 border-t border-gray-100 bg-[#F8FAFC] space-y-4">
                    
                    <p className="text-xs sm:text-sm text-gray-900 font-medium leading-relaxed">
                      {q.text}
                    </p>

                    {/* Choices Review for MCQ */}
                    {q.options && (
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isStudentPick = String(ansState?.response) === String(optIdx);
                          const isCorrectPick = String(q.correct_answer) === String(optIdx);

                          let borderClass = 'border-gray-200 bg-white text-gray-700';
                          if (isCorrectPick) borderClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          if (isStudentPick && !isCorrectPick) borderClass = 'border-rose-400 bg-rose-50 text-rose-950';

                          return (
                            <div key={optIdx} className={`p-3 rounded-xl border text-xs flex items-center justify-between ${borderClass}`}>
                              <div className="flex items-center space-x-2">
                                <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                                <span>{opt}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                {isCorrectPick && <span className="text-[10px] font-bold bg-emerald-200/80 text-emerald-900 px-2 py-0.5 rounded">Correct Key</span>}
                                {isStudentPick && <span className="text-[10px] font-bold bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded">Your Choice</span>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Short Answer Essay Response */}
                    {q.type === 'short_answer' && (
                      <div className="space-y-2">
                        <div className="p-3 rounded-xl bg-white border border-gray-200 text-xs space-y-1">
                          <span className="font-bold text-gray-500 uppercase text-[10px]">Your Answer:</span>
                          <p className="text-gray-900">{ansState?.response || 'No response provided.'}</p>
                        </div>
                        {ansState?.teacher_feedback && (
                          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900">
                            <span className="font-bold">Faculty Feedback:</span> {ansState.teacher_feedback}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Standard Textbook Explanation */}
                    {q.explanation && (
                      <div className="p-3.5 rounded-xl bg-white border border-gray-200 text-xs space-y-1">
                        <span className="font-bold text-indigo-700 uppercase text-[10px]">Reference Explanation:</span>
                        <p className="text-gray-700 leading-relaxed">{q.explanation}</p>
                      </div>
                    )}

                    {/* AI Personalized Tutor Explainer Button & Output */}
                    <div className="pt-1">
                      {!aiExplanations[q.id] ? (
                        <button
                          onClick={() => handleAskAITutor(q)}
                          disabled={loadingExplain === q.id}
                          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold transition-all"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                          <span>{loadingExplain === q.id ? 'Thinking with Gemini 3.1 Pro...' : 'Explain with AI Tutor (High Thinking)'}</span>
                        </button>
                      ) : (
                        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 text-xs space-y-2 animate-in fade-in">
                          <div className="flex items-center space-x-1.5 font-bold text-indigo-950">
                            <Brain className="w-4 h-4 text-[#7C3AED]" />
                            <span>AI Master Tutor Deep Dive:</span>
                          </div>
                          <p className="text-indigo-900 leading-relaxed whitespace-pre-wrap">
                            {aiExplanations[q.id]}
                          </p>
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
