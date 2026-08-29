import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  AlertTriangle, 
  Sparkles, 
  Brain,
  Download,
  Calendar
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { tests, attempts } = useApp();
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Score distribution data
  const scoreBuckets = [
    { range: '0-49%', count: 4, label: 'Needs Help' },
    { range: '50-69%', count: 18, label: 'Average' },
    { range: '70-84%', count: 56, label: 'Proficient' },
    { range: '85-100%', count: 64, label: 'Mastery' },
  ];

  const questionAccuracyData = [
    { topic: 'Binary Search Trees', accuracy: 88, difficulty: 'Easy' },
    { topic: 'Dynamic Programming', accuracy: 52, difficulty: 'Hard' },
    { topic: 'Graph Traversals (BFS/DFS)', accuracy: 74, difficulty: 'Medium' },
    { topic: 'Hashing & Collisions', accuracy: 81, difficulty: 'Medium' },
    { topic: 'Asymptotic Bounds', accuracy: 43, difficulty: 'Hard' },
  ];

  const COLORS = ['#F43F5E', '#F59E0B', '#3B82F6', '#10B981'];

  const handleGenerateCohortReport = () => {
    setLoadingAi(true);
    setTimeout(() => {
      setAiInsight(`AI Executive Cohort Diagnostics:
• Strongest Mastery: 88% accuracy across Binary Search Trees & Hash Maps.
• Intervention Alert: Asymptotic Analysis and DP Memoization show a 57% error rate among bottom-quartile students. Recommend 2 supplemental practice modules on recurrence relations.
• Integrity Index: 98.6% clean submission telemetry across 142 exams with zero anomalous pattern alerts.`);
      setLoadingAi(false);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-heading font-extrabold text-2xl text-gray-900">
              Curriculum Analytics &amp; Item Diagnostics
            </h1>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-200">
              Telemetry
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Psychometric item difficulty analysis, cohort grade distributions, and predictive intervention insights.
          </p>
        </div>

        <button
          onClick={handleGenerateCohortReport}
          disabled={loadingAi}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-bq-gradient text-white text-xs font-bold shadow-md shadow-indigo-500/20 hover:opacity-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>{loadingAi ? 'Synthesizing...' : 'Generate AI Cohort Summary'}</span>
        </button>
      </div>

      {/* AI Cohort Diagnostics Report */}
      {aiInsight && (
        <div className="bg-gradient-to-br from-indigo-950 to-[#1E1B4B] p-6 rounded-3xl text-white shadow-xl space-y-3 animate-in fade-in">
          <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Brain className="w-4 h-4 text-purple-400" />
            <span>Gemini 3.1 Pro Executive Curriculum Diagnostic</span>
          </div>
          <p className="text-xs sm:text-sm text-indigo-100 whitespace-pre-wrap leading-relaxed">
            {aiInsight}
          </p>
        </div>
      )}

      {/* Top 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Median Cohort Score</span>
          <div className="font-heading font-extrabold text-3xl text-gray-900 mt-2">78.5%</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1">+3.2% vs previous term</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Completion Rate</span>
          <div className="font-heading font-extrabold text-3xl text-gray-900 mt-2">97.4%</div>
          <p className="text-xs text-gray-500 mt-1">142 of 146 enrolled attempts</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Item Discrimination (Avg)</span>
          <div className="font-heading font-extrabold text-3xl text-indigo-600 mt-2">0.42</div>
          <p className="text-xs text-emerald-600 font-semibold mt-1">Excellent psychometric validity</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Score Distribution Bar Chart */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <div>
            <h3 className="font-heading font-bold text-base text-gray-900">Score Distribution Histogram</h3>
            <p className="text-xs text-gray-500">Student count grouped by performance brackets</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreBuckets} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#6B7280' }} stroke="#E5E7EB" />
                <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} stroke="#E5E7EB" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1E1B4B', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#4F46E5" radius={[6, 6, 0, 0]}>
                  {scoreBuckets.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Accuracy Breakdown */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <div>
            <h3 className="font-heading font-bold text-base text-gray-900">Topic-Wise Accuracy Rates</h3>
            <p className="text-xs text-gray-500">Lowest performing topics highlighted for revision</p>
          </div>

          <div className="space-y-3 pt-2">
            {questionAccuracyData.map(topic => {
              const isLow = topic.accuracy < 60;
              return (
                <div key={topic.topic} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-gray-800">{topic.topic}</span>
                    <span className={`font-mono-code font-bold ${isLow ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {topic.accuracy}% accuracy
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isLow ? 'bg-rose-500' : topic.accuracy < 80 ? 'bg-indigo-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${topic.accuracy}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
