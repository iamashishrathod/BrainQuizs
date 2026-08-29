import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckSquare, 
  Sparkles, 
  Send, 
  Brain, 
  CheckCircle2, 
  User, 
  FileText, 
  Loader2,
  Clock
} from 'lucide-react';

export const TeacherGradingView: React.FC = () => {
  const { attempts, tests, updateManualGrade, showToast } = useApp();
  const [selectedAttemptId, setSelectedAttemptId] = useState<string>(attempts[0]?.id || '');
  const [gradingFeedback, setGradingFeedback] = useState<Record<string, string>>({});
  const [gradingScores, setGradingScores] = useState<Record<string, number>>({});
  const [loadingAiGrade, setLoadingAiGrade] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, { score: number; rationale: string }>>({});

  const currentAttempt = attempts.find(a => a.id === selectedAttemptId) || attempts[0];
  const currentTest = tests.find(t => t.id === currentAttempt?.test_id);

  if (!currentAttempt || !currentTest) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-gray-200">
        <p className="text-gray-500">No submissions available for grading.</p>
      </div>
    );
  }

  // Find short answer questions in this attempt
  const shortAnswerQuestions = currentTest.questions.filter(q => q.type === 'short_answer');

  const handleAskAIGrading = async (q: any, studentAns: string) => {
    setLoadingAiGrade(q.id);
    try {
      const res = await fetch('/api/ai/grade-short-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: q.text,
          studentAnswer: studentAns || 'No response provided',
          rubric: q.explanation || 'Accurate technical understanding with sound mathematical or algorithmic justification',
          maxMarks: q.marks
        })
      });

      const data = await res.json();
      if (data.success && data.evaluation) {
        setAiSuggestions(prev => ({
          ...prev,
          [q.id]: {
            score: data.evaluation.suggestedMarks ?? q.marks,
            rationale: data.evaluation.rationale ?? 'Evaluated against academic rubric.'
          }
        }));

        // Pre-fill score and feedback
        setGradingScores(prev => ({ ...prev, [q.id]: data.evaluation.suggestedMarks }));
        setGradingFeedback(prev => ({ ...prev, [q.id]: data.evaluation.rationale }));
        showToast('AI Grade & Rubric feedback generated with High Thinking!', 'success');
      }
    } catch (err) {
      console.error('Error fetching AI grade:', err);
      showToast('Failed to evaluate with AI.', 'error');
    } finally {
      setLoadingAiGrade(null);
    }
  };

  const handleSaveGrade = (qId: string, maxMarks: number) => {
    const score = gradingScores[qId] !== undefined ? gradingScores[qId] : maxMarks;
    const feedback = gradingFeedback[qId] || 'Good effort and thorough explanation.';

    updateManualGrade(currentAttempt.id, qId, score, feedback);
    showToast('Marks and qualitative feedback saved successfully!', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-heading font-extrabold text-2xl text-gray-900">
              Manual Grading &amp; Essay Evaluator
            </h1>
            <span className="text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full border border-amber-200">
              Teacher Action Queue
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Review subjective responses with AI-assisted rubric scoring powered by Gemini 3.1 Pro.
          </p>
        </div>

        {/* Attempt Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-gray-500">Student:</span>
          <select
            value={selectedAttemptId}
            onChange={(e) => setSelectedAttemptId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-800 bg-white outline-none focus:border-indigo-500"
          >
            {attempts.map(att => (
              <option key={att.id} value={att.id}>
                {att.student_name} - {att.test_title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Student Meta Details */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-sm text-gray-900">{currentAttempt.student_name}</h3>
            <p className="text-[11px] text-gray-500">{currentAttempt.test_title} &bull; Submitted {currentAttempt.submitted_at?.split('T')[0]}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono-code">
          <div>
            <span className="text-gray-400">Current Tally: </span>
            <span className="font-bold text-indigo-700">{currentAttempt.score}/{currentAttempt.total_marks} pts</span>
          </div>
        </div>
      </div>

      {/* Questions Grading List */}
      {shortAnswerQuestions.length === 0 ? (
        <div className="p-8 bg-white rounded-2xl border border-gray-200 text-center">
          <p className="text-xs text-gray-500">This assessment only contains auto-graded multiple choice questions.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {shortAnswerQuestions.map((q, idx) => {
            const ansState = currentAttempt.answers[q.id];
            const currentScore = gradingScores[q.id] ?? ansState?.marks_awarded ?? q.marks;
            const currentFb = gradingFeedback[q.id] ?? ansState?.teacher_feedback ?? '';
            const aiData = aiSuggestions[q.id];

            return (
              <div
                key={q.id}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5"
              >
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold text-xs">
                      Question {idx + 1}
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">{q.topic || 'Theory'}</span>
                  </div>
                  <span className="text-xs font-mono-code font-bold text-gray-700">
                    Max Marks: {q.marks}
                  </span>
                </div>

                {/* Prompt */}
                <div className="space-y-1">
                  <h4 className="font-heading font-semibold text-sm text-gray-900">
                    {q.text}
                  </h4>
                  {q.explanation && (
                    <p className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                      <strong className="text-gray-700">Grading Rubric Key:</strong> {q.explanation}
                    </p>
                  )}
                </div>

                {/* Student Response */}
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Student Submitted Answer:</span>
                  <div className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100 text-xs sm:text-sm text-gray-900 leading-relaxed font-sans">
                    {ansState?.response || <span className="italic text-gray-400">No response provided</span>}
                  </div>
                </div>

                {/* AI Rubric Assist Button */}
                <div className="pt-1">
                  <button
                    onClick={() => handleAskAIGrading(q, String(ansState?.response || ''))}
                    disabled={loadingAiGrade === q.id}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all"
                  >
                    {loadingAiGrade === q.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Evaluating with Gemini 3.1 Pro Thinking Mode...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate AI Suggested Marks &amp; Rubric Rationale</span>
                      </>
                    )}
                  </button>

                  {aiData && (
                    <div className="mt-3 p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 text-xs space-y-1.5 animate-in fade-in">
                      <div className="flex items-center space-x-1.5 font-bold text-indigo-950">
                        <Brain className="w-4 h-4 text-purple-600" />
                        <span>AI Suggestion: {aiData.score} / {q.marks} Marks</span>
                      </div>
                      <p className="text-indigo-900 leading-relaxed">
                        {aiData.rationale}
                      </p>
                    </div>
                  )}
                </div>

                {/* Teacher Score Input & Qualitative Feedback */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-3 border-t border-gray-100">
                  <div className="sm:col-span-3 space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Awarded Marks (0 - {q.marks}):</label>
                    <input
                      type="number"
                      min={0}
                      max={q.marks}
                      step={0.5}
                      value={currentScore}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setGradingScores(prev => ({ ...prev, [q.id]: val }));
                      }}
                      className="w-full p-2.5 rounded-xl border border-gray-300 font-mono-code font-bold text-sm text-gray-900 text-center outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="sm:col-span-9 space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">Feedback for Student:</label>
                    <input
                      type="text"
                      value={currentFb}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGradingFeedback(prev => ({ ...prev, [q.id]: val }));
                      }}
                      placeholder="e.g. Excellent reasoning on the worst-case boundary condition."
                      className="w-full p-2.5 rounded-xl border border-gray-300 text-xs text-gray-900 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleSaveGrade(q.id, q.marks)}
                    className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save &amp; Confirm Marks</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
