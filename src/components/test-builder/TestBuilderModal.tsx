import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Test, Question, QuestionType } from '../../types';
import { 
  Sparkles, 
  PlusCircle, 
  Image as ImageIcon, 
  Trash2, 
  Layers, 
  Clock, 
  ShieldCheck, 
  Check, 
  ArrowRight,
  Brain,
  Sliders,
  Ratio,
  Loader2,
  AlertCircle,
  Copy,
  ChevronUp,
  ChevronDown,
  Hash
} from 'lucide-react';

export const TestBuilderModal: React.FC = () => {
  const { currentUser, addTest, setActiveView, showToast } = useApp();

  // Mode: 'ai-generate' | 'manual'
  const [buildMode, setBuildMode] = useState<'ai-generate' | 'manual'>('ai-generate');
  
  // AI Generator Inputs
  const [aiTopic, setAiTopic] = useState('Machine Learning & Neural Architectures');
  const [aiDifficulty, setAiDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [aiCount, setAiCount] = useState(10);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  // AI Image Generator Inputs
  const [imagePrompt, setImagePrompt] = useState('');
  const [selectedAspectRatio, setSelectedAspectRatio] = useState('16:9');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [targetQuestionIndexForImage, setTargetQuestionIndexForImage] = useState<number | null>(null);

  // Form State for Test
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Computer Science');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [negativeMarkingRatio, setNegativeMarkingRatio] = useState(0.25);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [enableFullscreen, setEnableFullscreen] = useState(true);
  const [disableCopyPaste, setDisableCopyPaste] = useState(true);
  const [assignedTo, setAssignedTo] = useState('All Cohort Students');

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: `q-man-${Date.now()}-1`,
      type: 'mcq',
      text: 'What is the primary function of an activation function in a neural network layer?',
      options: [
        'To introduce non-linearity enabling representation of complex functions',
        'To calculate batch gradient descent steps',
        'To compress database storage size',
        'To normalize floating point clock cycles'
      ],
      correct_answer: '0',
      marks: 4,
      negative_marks: 1,
      topic: 'Neural Networks',
      difficulty: 'Easy',
      explanation: 'Without non-linear activation functions, stacked neural network layers collapse into a single linear transformation.'
    }
  ]);

  // Handler: Generate Quiz with Gemini 3.1 Pro (High Thinking)
  const handleAIGenerateQuiz = async () => {
    if (!aiTopic.trim()) {
      showToast('Please enter a subject or topic for AI generation.', 'warning');
      return;
    }

    const safeCount = Math.min(Math.max(Number(aiCount) || 5, 1), 50);

    setIsGeneratingQuiz(true);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic,
          difficulty: aiDifficulty,
          questionCount: safeCount,
          questionTypes: ['mcq', 'true_false', 'short_answer']
        })
      });

      const json = await res.json();
      if (json.success && json.data) {
        setTitle(json.data.title || `${aiTopic} Assessment`);
        setDescription(json.data.description || `Comprehensive exam on ${aiTopic}`);
        setCategory(json.data.category || aiTopic);
        if (json.data.questions && Array.isArray(json.data.questions)) {
          setQuestions(json.data.questions.slice(0, 50));
        }
        showToast(`Generated ${json.data.questions?.length || safeCount} questions (Max limit: 50) with High Thinking AI!`, 'success');
      } else {
        showToast('Failed to generate quiz. Please retry.', 'error');
      }
    } catch (err) {
      console.error('AI generation error:', err);
      showToast('Network error while generating quiz.', 'error');
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // Handler: Generate Image Diagram with Aspect Ratio
  const handleGenerateQuestionImage = async (qIdx: number) => {
    if (!imagePrompt.trim()) {
      showToast('Please specify a diagram description.', 'warning');
      return;
    }

    setIsGeneratingImage(true);
    setTargetQuestionIndexForImage(qIdx);
    try {
      const res = await fetch('/api/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          aspectRatio: selectedAspectRatio
        })
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        setQuestions(prev => {
          const clone = [...prev];
          clone[qIdx].image_url = data.imageUrl;
          return clone;
        });
        showToast(`Generated diagram with ${selectedAspectRatio} aspect ratio!`, 'success');
        setImagePrompt('');
      }
    } catch (err) {
      console.error('Image generation error:', err);
      showToast('Failed to generate diagram image.', 'error');
    } finally {
      setIsGeneratingImage(false);
      setTargetQuestionIndexForImage(null);
    }
  };

  const handleAddBlankQuestion = (type: QuestionType = 'mcq') => {
    if (questions.length >= 50) {
      showToast('Maximum question limit of 50 questions reached for this assessment.', 'warning');
      return;
    }
    const newQ: Question = {
      id: `q-user-${Date.now()}-${questions.length + 1}`,
      type,
      text: `Question ${questions.length + 1}: Sample question prompt...`,
      options: type === 'mcq' ? ['Option A', 'Option B', 'Option C', 'Option D'] : type === 'true_false' ? ['True', 'False'] : undefined,
      correct_answer: '0',
      marks: type === 'short_answer' ? 5 : 4,
      negative_marks: type === 'short_answer' ? 0 : 1,
      topic: category || 'General',
      difficulty: 'Medium',
      explanation: 'Detailed educational explanation of why this answer is correct.'
    };
    setQuestions(prev => [...prev, newQ]);
    showToast(`Added question ${questions.length + 1}/50`, 'info');
  };

  const handleBulkAdd = (amount: number) => {
    const remaining = 50 - questions.length;
    if (remaining <= 0) {
      showToast('Already at maximum limit of 50 questions.', 'warning');
      return;
    }
    const toAdd = Math.min(amount, remaining);
    const newItems: Question[] = Array.from({ length: toAdd }, (_, i) => {
      const qNum = questions.length + i + 1;
      const type: QuestionType = qNum % 5 === 0 ? 'short_answer' : qNum % 3 === 0 ? 'true_false' : 'mcq';
      return {
        id: `q-bulk-${Date.now()}-${qNum}`,
        type,
        text: `Question ${qNum}: Specify problem statement and evaluation parameters...`,
        options: type === 'mcq' ? ['Option A', 'Option B', 'Option C', 'Option D'] : type === 'true_false' ? ['True', 'False'] : undefined,
        correct_answer: '0',
        marks: type === 'short_answer' ? 5 : 4,
        negative_marks: type === 'short_answer' ? 0 : 1,
        topic: category || 'Domain Concepts',
        difficulty: qNum % 4 === 0 ? 'Hard' : qNum % 2 === 0 ? 'Medium' : 'Easy',
        explanation: 'Detailed explanation for student review.'
      };
    });
    setQuestions(prev => [...prev, ...newItems]);
    showToast(`Added ${toAdd} questions. Total: ${questions.length + toAdd}/50`, 'success');
  };

  const handleDuplicateQuestion = (idx: number) => {
    if (questions.length >= 50) {
      showToast('Maximum question limit of 50 reached.', 'warning');
      return;
    }
    const source = questions[idx];
    const copy: Question = {
      ...source,
      id: `q-dup-${Date.now()}-${questions.length + 1}`,
      text: `${source.text} (Copy)`
    };
    const nextList = [...questions];
    nextList.splice(idx + 1, 0, copy);
    setQuestions(nextList);
    showToast(`Duplicated question as #${idx + 2} (${nextList.length}/50)`, 'info');
  };

  const handleMoveQuestion = (idx: number, direction: 'up' | 'down') => {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === questions.length - 1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const copy = [...questions];
    const item = copy[idx];
    copy[idx] = copy[targetIdx];
    copy[targetIdx] = item;
    setQuestions(copy);
  };

  const handleRemoveQuestion = (idx: number) => {
    setQuestions(prev => prev.filter((_, i) => i !== idx));
  };

  const handlePublishTest = () => {
    if (!title.trim()) {
      showToast('Please provide an assessment title.', 'warning');
      return;
    }
    if (questions.length === 0) {
      showToast('Please add at least one question.', 'warning');
      return;
    }

    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 4), 0);

    const newTest: Test = {
      id: `test-pub-${Date.now()}`,
      organization_id: currentUser.organization_id,
      created_by: currentUser.id,
      creator_name: currentUser.name,
      title: title || 'Assessment Test',
      description: description || 'Academic evaluation test',
      category: category || 'General',
      duration_minutes: durationMinutes,
      total_marks: totalMarks,
      shuffle_questions: shuffleQuestions,
      shuffle_options: shuffleOptions,
      negative_marking_ratio: negativeMarkingRatio,
      start_at: new Date().toISOString(),
      end_at: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
      status: 'published',
      assigned_to: assignedTo,
      antiCheatConfig: {
        enableFullscreen,
        maxTabSwitches: 3,
        randomizeQuestions: shuffleQuestions,
        disableCopyPaste
      },
      questions
    };

    addTest(newTest);
    setActiveView('test-list');
  };

  const aspectRatios = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-heading font-extrabold text-2xl text-gray-900">
              Exam Authoring Studio
            </h1>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-200">
              Faculty / Admin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Author curriculum exams with Gemini 3.1 Pro High-Thinking AI, configure negative marking, and embed diagram illustrations.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveView('dashboard')}
            className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 text-xs font-bold hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handlePublishTest}
            className="px-6 py-2 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20"
          >
            Publish Exam
          </button>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => setBuildMode('ai-generate')}
          className={`p-5 rounded-2xl border text-left transition-all flex items-start space-x-4 ${
            buildMode === 'ai-generate'
              ? 'bg-indigo-50/80 border-indigo-500 ring-1 ring-indigo-500 shadow-sm'
              : 'bg-white border-gray-200 hover:bg-gray-50'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#4F46E5] text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-heading font-bold text-sm text-gray-900">AI Generator (High Thinking)</h3>
              <span className="text-[9px] font-extrabold bg-indigo-600 text-white px-1.5 py-0.5 rounded uppercase">
                Gemini 3.1 Pro
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Deep reasoning mode creates balanced STEM, coding, and curriculum exams with step-by-step solutions.
            </p>
          </div>
        </button>

        <button
          onClick={() => setBuildMode('manual')}
          className={`p-5 rounded-2xl border text-left transition-all flex items-start space-x-4 ${
            buildMode === 'manual'
              ? 'bg-indigo-50/80 border-indigo-500 ring-1 ring-indigo-500 shadow-sm'
              : 'bg-white border-gray-200 hover:bg-gray-50'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-sm text-gray-900">Manual Test Assembly</h3>
            <p className="text-xs text-gray-500 mt-1">
              Custom author questions from scratch, set individual mark weights, and fine-tune negative marking ratios.
            </p>
          </div>
        </button>
      </div>

      {/* AI Generator Control Panel */}
      {buildMode === 'ai-generate' && (
        <div className="bg-gradient-to-br from-indigo-950 to-[#1E1B4B] p-6 sm:p-8 rounded-3xl text-white shadow-xl space-y-6">
          <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>High Thinking Mode Generator</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-6 space-y-1.5">
              <label className="text-xs font-semibold text-indigo-200">Exam Topic / Curriculum Subject:</label>
              <input
                type="text"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="e.g. Distributed Systems, Calculus III, Organic Chemistry..."
                className="w-full px-4 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/60 text-white placeholder-indigo-300/50 text-xs sm:text-sm outline-none focus:border-indigo-400"
              />
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <label className="text-xs font-semibold text-indigo-200">Difficulty Level:</label>
              <select
                value={aiDifficulty}
                onChange={(e) => setAiDifficulty(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/60 text-white text-xs sm:text-sm outline-none focus:border-indigo-400"
              >
                <option value="Easy" className="text-gray-900">Easy (Foundational)</option>
                <option value="Medium" className="text-gray-900">Medium (Standard)</option>
                <option value="Hard" className="text-gray-900">Hard (Challenging)</option>
              </select>
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-indigo-200">Question Count:</label>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Limit: 50
                </span>
              </div>
              <div className="flex gap-1.5 items-center">
                <select
                  value={aiCount}
                  onChange={(e) => setAiCount(Number(e.target.value))}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/60 text-white text-xs sm:text-sm outline-none focus:border-indigo-400 font-mono-code font-bold"
                >
                  <option value={5} className="text-gray-900">5 Questions</option>
                  <option value={10} className="text-gray-900">10 Questions</option>
                  <option value={15} className="text-gray-900">15 Questions</option>
                  <option value={20} className="text-gray-900">20 Questions</option>
                  <option value={25} className="text-gray-900">25 Questions</option>
                  <option value={30} className="text-gray-900">30 Questions</option>
                  <option value={40} className="text-gray-900">40 Questions</option>
                  <option value={50} className="text-gray-900">50 Questions (Max)</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={aiCount}
                  onChange={(e) => setAiCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
                  className="w-16 px-2 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/60 text-white text-xs sm:text-sm text-center outline-none focus:border-indigo-400 font-mono-code font-bold"
                  title="Direct custom count (1-50)"
                />
              </div>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-indigo-800/40">
            <span className="text-[11px] text-indigo-300 font-medium">Quick Count Presets:</span>
            {[5, 10, 20, 30, 50].map(cnt => (
              <button
                key={cnt}
                type="button"
                onClick={() => setAiCount(cnt)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold transition-all ${
                  aiCount === cnt
                    ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                    : 'bg-indigo-900/80 text-indigo-200 hover:bg-indigo-800 border border-indigo-700/50'
                }`}
              >
                {cnt} Qs{cnt === 50 ? ' (Max Limit)' : ''}
              </button>
            ))}
          </div>

          <button
            onClick={handleAIGenerateQuiz}
            disabled={isGeneratingQuiz}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-95 text-white font-heading font-bold text-xs sm:text-sm shadow-lg shadow-indigo-500/30 flex items-center justify-center space-x-2 transition-all"
          >
            {isGeneratingQuiz ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Synthesizing {aiCount} Questions with Gemini 3.1 Pro Thinking Mode...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate High-Accuracy Assessment ({aiCount} Questions)</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Test Meta Configuration */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-5">
        <h3 className="font-heading font-bold text-base text-gray-900 border-b border-gray-100 pb-3">
          Exam Parameters &amp; Anti-Cheat Security Settings
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-gray-700">Exam Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Data Structures Midterm"
              className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-gray-900"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-gray-700">Category / Discipline:</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Computer Science"
              className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-gray-900"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-gray-700">Duration (Minutes):</label>
            <input
              type="number"
              min={5}
              max={180}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-gray-900 font-mono-code"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-gray-700">Negative Marking Ratio:</label>
            <select
              value={negativeMarkingRatio}
              onChange={(e) => setNegativeMarkingRatio(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-gray-900"
            >
              <option value={0}>0% (No negative penalty)</option>
              <option value={0.25}>25% (-1 pt for 4-mark Q)</option>
              <option value={0.33}>33% (1/3rd penalty)</option>
              <option value={0.5}>50% (Strict penalty)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-gray-700">Assign To:</label>
            <input
              type="text"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              placeholder="e.g. CS-101 Cohort"
              className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none text-gray-900"
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="font-semibold text-gray-700 block">Fairness &amp; Deterrent Toggles:</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableFullscreen}
                  onChange={(e) => setEnableFullscreen(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                <span>Fullscreen Enforcement</span>
              </label>
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={disableCopyPaste}
                  onChange={(e) => setDisableCopyPaste(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                <span>Block Clipboard</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Question Items Editor */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-heading font-bold text-base text-gray-900">
                Assessment Questions ({questions.length} / 50)
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                questions.length >= 50
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-indigo-50 text-indigo-700'
              }`}>
                {questions.length >= 50 ? 'Max Limit Reached' : `${50 - questions.length} Slots Left`}
              </span>
            </div>
            <div className="w-48 bg-gray-100 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  questions.length >= 50 ? 'bg-amber-500' : 'bg-indigo-600'
                }`}
                style={{ width: `${Math.min(100, (questions.length / 50) * 100)}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => handleAddBlankQuestion('mcq')}
              disabled={questions.length >= 50}
              className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold disabled:opacity-40"
            >
              + Add MCQ
            </button>
            <button
              onClick={() => handleAddBlankQuestion('true_false')}
              disabled={questions.length >= 50}
              className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold disabled:opacity-40"
            >
              + Add T/F
            </button>
            <button
              onClick={() => handleAddBlankQuestion('short_answer')}
              disabled={questions.length >= 50}
              className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold disabled:opacity-40"
            >
              + Add Short Ans
            </button>
            <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block" />
            <button
              onClick={() => handleBulkAdd(5)}
              disabled={questions.length >= 50}
              className="px-2 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold disabled:opacity-40"
              title="Add 5 questions in bulk"
            >
              +5 Qs
            </button>
            <button
              onClick={() => handleBulkAdd(10)}
              disabled={questions.length >= 50}
              className="px-2 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold disabled:opacity-40"
              title="Add 10 questions in bulk"
            >
              +10 Qs
            </button>
            <button
              onClick={() => handleBulkAdd(50 - questions.length)}
              disabled={questions.length >= 50}
              className="px-2 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-bold disabled:opacity-40"
              title="Fill remaining slots up to 50 questions"
            >
              Fill to 50
            </button>
          </div>
        </div>

        {/* Quick Question Jumper for large question sets (up to 50) */}
        {questions.length > 4 && (
          <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-200/80">
            <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Hash className="w-3.5 h-3.5 text-indigo-600" />
              <span>Quick Navigator (Jump to Question 1 - {questions.length}):</span>
            </div>
            <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
              {questions.map((_, idx) => (
                <a
                  key={idx}
                  href={`#question-card-${idx}`}
                  className="w-7 h-7 rounded-lg bg-white border border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 text-gray-700 hover:text-indigo-700 text-xs font-mono-code font-bold flex items-center justify-center transition-all shadow-2xs"
                >
                  {idx + 1}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          {questions.map((q, qIdx) => (
            <div
              key={q.id}
              id={`question-card-${qIdx}`}
              className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4 scroll-mt-24"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-mono-code font-bold">
                    {qIdx + 1}
                  </span>
                  <span className="text-xs font-bold uppercase text-gray-600">
                    {q.type.toUpperCase().replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono-code">
                    (Question {qIdx + 1} of {questions.length})
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <div className="flex items-center space-x-1 mr-2">
                    <span className="text-gray-500">Marks:</span>
                    <input
                      type="number"
                      value={q.marks}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setQuestions(prev => {
                          const copy = [...prev];
                          copy[qIdx].marks = val;
                          return copy;
                        });
                      }}
                      className="w-12 p-1 border rounded text-center font-mono-code font-bold"
                    />
                  </div>

                  {/* Reorder and Duplicate Controls */}
                  <button
                    onClick={() => handleMoveQuestion(qIdx, 'up')}
                    disabled={qIdx === 0}
                    className="p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-20 rounded"
                    title="Move Up"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleMoveQuestion(qIdx, 'down')}
                    disabled={qIdx === questions.length - 1}
                    className="p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-20 rounded"
                    title="Move Down"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDuplicateQuestion(qIdx)}
                    disabled={questions.length >= 50}
                    className="p-1.5 text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 rounded"
                    title="Duplicate Question"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"
                    title="Delete Question"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Question Prompt:</label>
                <textarea
                  rows={2}
                  value={q.text}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuestions(prev => {
                      const copy = [...prev];
                      copy[qIdx].text = val;
                      return copy;
                    });
                  }}
                  className="w-full p-3 rounded-xl border border-gray-200 text-xs sm:text-sm outline-none focus:border-indigo-500"
                />
              </div>

              {/* Diagram / Image Affordance with Configurable Aspect Ratio */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-gray-700">
                    <ImageIcon className="w-4 h-4 text-indigo-600" />
                    <span>AI Question Illustration / Diagram Generator</span>
                  </div>
                  {q.image_url && (
                    <button
                      onClick={() => {
                        setQuestions(prev => {
                          const copy = [...prev];
                          copy[qIdx].image_url = undefined;
                          return copy;
                        });
                      }}
                      className="text-[11px] text-rose-600 hover:underline font-semibold"
                    >
                      Remove Diagram
                    </button>
                  )}
                </div>

                {q.image_url ? (
                  <div className="rounded-xl overflow-hidden border border-gray-200 max-h-56 bg-white flex items-center justify-center">
                    <img src={q.image_url} alt="Attached diagram" className="h-full object-contain" />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-gray-500 uppercase">Aspect Ratio:</span>
                      {aspectRatios.map(ar => (
                        <button
                          key={ar}
                          type="button"
                          onClick={() => setSelectedAspectRatio(ar)}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono-code font-bold transition-all ${
                            selectedAspectRatio === ar
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {ar}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={targetQuestionIndexForImage === qIdx ? imagePrompt : ''}
                        onChange={(e) => {
                          setTargetQuestionIndexForImage(qIdx);
                          setImagePrompt(e.target.value);
                        }}
                        placeholder="e.g. Binary Search Tree with nodes 50, 30, 70, balanced diagram..."
                        className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs bg-white outline-none focus:border-indigo-500"
                      />
                      <button
                        onClick={() => handleGenerateQuestionImage(qIdx)}
                        disabled={isGeneratingImage && targetQuestionIndexForImage === qIdx}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow flex items-center gap-1.5"
                      >
                        {isGeneratingImage && targetQuestionIndexForImage === qIdx ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5" />
                        )}
                        <span>Generate Image</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Options for MCQ */}
              {q.options && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700">
                    Choices &amp; Correct Answer Key:
                  </label>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = String(q.correct_answer) === String(optIdx);
                      return (
                        <div key={optIdx} className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setQuestions(prev => {
                                const copy = [...prev];
                                copy[qIdx].correct_answer = String(optIdx);
                                return copy;
                              });
                            }}
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
                              isCorrect ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                            title="Click to set as correct answer"
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </button>
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => {
                              const val = e.target.value;
                              setQuestions(prev => {
                                const copy = [...prev];
                                if (copy[qIdx].options) {
                                  copy[qIdx].options![optIdx] = val;
                                }
                                return copy;
                              });
                            }}
                            className="flex-1 p-2 rounded-lg border border-gray-200 text-xs"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Explanation Field */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Educational Explanation:</label>
                <input
                  type="text"
                  value={q.explanation || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuestions(prev => {
                      const copy = [...prev];
                      copy[qIdx].explanation = val;
                      return copy;
                    });
                  }}
                  placeholder="Rationale displayed to student upon score evaluation..."
                  className="w-full p-2 rounded-lg border border-gray-200 text-xs"
                />
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
