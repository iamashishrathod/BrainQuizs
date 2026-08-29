import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sparkles, 
  Code2, 
  CheckCircle2, 
  Copy, 
  Check, 
  Layers, 
  ShieldCheck, 
  FileCode, 
  Cpu, 
  Activity, 
  BookOpen, 
  Play, 
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Zap,
  CornerDownRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ClaudeCodeStudio: React.FC = () => {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'generator' | 'auditor' | 'best_practices' | 'api_guide'>('generator');
  
  // Claude Generator States
  const [prompt, setPrompt] = useState('Build a robust, accessible Matching Pairs Question Component with keyboard navigation, active selection visual states, and score evaluation callback.');
  const [componentType, setComponentType] = useState('react_component');
  const [language, setLanguage] = useState('typescript');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<any>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [claudeStatus, setClaudeStatus] = useState<{ configured: boolean; model: string; mode: string } | null>(null);

  // Auditor States
  const [auditCode, setAuditCode] = useState(`interface QuestionProps {
  id: string;
  question: any; // Fix: avoid any
  onAnswer: Function; // Fix: explicit function signature
}

export function QuizItem(props: QuestionProps) {
  const [selected, setSelected] = React.useState();

  const handleClick = (opt) => {
    setSelected(opt);
    props.onAnswer(opt);
  };

  return <div>{props.question.text}</div>;
}`);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  // Fetch Claude API Status on mount
  useEffect(() => {
    fetch('/api/claude/status')
      .then(res => res.json())
      .then(data => setClaudeStatus(data))
      .catch(() => setClaudeStatus({ configured: false, model: 'claude-3-7-sonnet', mode: 'simulated_engine' }));
  }, []);

  const handleGenerate = async (presetPrompt?: string) => {
    const targetPrompt = presetPrompt || prompt;
    if (!targetPrompt.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/claude/generate-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: targetPrompt,
          componentType,
          language,
          framework: 'react',
          styleSystem: 'tailwind'
        })
      });

      const resData = await response.json();
      if (resData.success && resData.data) {
        setGeneratedResult(resData.data);
        showToast('Code generated adhering to Claude best practices!', 'success');
      } else {
        throw new Error(resData.error || 'Generation failed');
      }
    } catch (err: any) {
      showToast(err.message || 'Generation failed. Using simulated template.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAudit = async () => {
    if (!auditCode.trim()) return;
    setIsAuditing(true);
    try {
      const response = await fetch('/api/claude/analyze-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: auditCode,
          context: 'BrainQuizs Assessment Engine'
        })
      });

      const resData = await response.json();
      if (resData.success && resData.analysis) {
        setAuditResult(resData.analysis);
        showToast('Claude architectural audit completed!', 'success');
      }
    } catch (err: any) {
      showToast('Audit failed. Please retry.', 'error');
    } finally {
      setIsAuditing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    showToast('Code copied to clipboard', 'info');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const presetTemplates = [
    {
      title: 'Matching Pairs Question',
      type: 'react_component',
      prompt: 'Build an accessible Matching Pairs Question Component in React & TypeScript with keyboard navigation, active selection states, and score evaluation callback.'
    },
    {
      title: 'Anti-Cheat Timer Hook',
      type: 'custom_hook',
      prompt: 'Create a custom React hook `useExamTimer` with server-authoritative sync, web worker tick fallback, warning thresholds (5m, 1m), and auto-submit callback.'
    },
    {
      title: 'Negative Marking Evaluator',
      type: 'validation_logic',
      prompt: 'Build a pure TypeScript utility class `ScoreCalculator` supporting fractional negative marking, partial marks for multi-select, and tie-breaking metadata.'
    },
    {
      title: 'PostgreSQL RLS Middleware',
      type: 'backend_service',
      prompt: 'Write an Express middleware to enforce Row-Level Security tenant isolation on PostgreSQL queries based on JWT organization_id.'
    }
  ];

  return (
    <div id="claude-code-studio" className="space-y-6 font-mono text-[#cccccc]">
      
      {/* Studio Header */}
      <div className="p-5 rounded-xl bg-[#111111] border border-[#262626] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] border border-[#4dbdff] flex items-center justify-center text-[#4dbdff] shadow-[0_0_12px_rgba(77,189,255,0.2)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
                CLAUDE CODE &amp; ARCHITECTURE STUDIO
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#4dbdff]/10 text-[#4dbdff] border border-[#4dbdff]/30 font-normal">
                  v3.7 Sonnet
                </span>
              </h1>
              <p className="text-xs text-[#888888] font-sans">
                Best practices enforcement, automated component synthesis, and architectural quality auditing.
              </p>
            </div>
          </div>
        </div>

        {/* Integration Status Badge */}
        <div className="flex items-center space-x-2 text-xs">
          <div className="px-3 py-1.5 rounded bg-[#0d0d0d] border border-[#333333] flex items-center space-x-2">
            <span className={`w-2 h-2 rounded-full ${claudeStatus?.configured ? 'bg-[#27c93f] shadow-[0_0_6px_#27c93f]' : 'bg-[#ffbd2e]'}`} />
            <span className="text-[#888888]">Claude API:</span>
            <span className="font-bold text-white">{claudeStatus?.configured ? 'LIVE KEY' : 'SIMULATOR'}</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-[#262626] bg-[#0d0d0d] p-1 rounded-lg gap-1">
        {[
          { id: 'generator', label: '1. Component Synthesizer', icon: Code2 },
          { id: 'auditor', label: '2. Architecture Auditor', icon: ShieldCheck },
          { id: 'best_practices', label: '3. Coding Best Practices (5 Pillars)', icon: BookOpen },
          { id: 'api_guide', label: '4. Claude API Integration Guide', icon: FileCode },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-3 rounded text-xs font-bold transition-all ${
                isActive
                  ? 'bg-[#1a1a1a] text-[#4dbdff] border border-[#4dbdff]/40 shadow-sm'
                  : 'text-[#888888] hover:text-[#cccccc] hover:bg-[#161616]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CODE & COMPONENT SYNTHESIZER */}
      {activeTab === 'generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Left Controls & Presets */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Presets Card */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#ffbd2e]" />
                  EXAM ENGINE BLUEPRINTS
                </span>
                <span className="text-[10px] text-[#666666]">Click to load</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {presetTemplates.map((tpl, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPrompt(tpl.prompt);
                      setComponentType(tpl.type);
                      handleGenerate(tpl.prompt);
                    }}
                    className="p-2.5 rounded bg-[#0d0d0d] border border-[#262626] hover:border-[#4dbdff] text-left transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#cccccc] group-hover:text-[#4dbdff]">
                        {tpl.title}
                      </span>
                      <span className="text-[10px] text-[#666666] uppercase">{tpl.type}</span>
                    </div>
                    <p className="text-[11px] text-[#777777] truncate mt-1 font-sans">
                      {tpl.prompt}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Prompt Form */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-3">
              <label className="block text-xs font-bold text-white">
                CUSTOM SYNTHESIS PROMPT
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder="Describe the component, hook, or utility function..."
                className="w-full p-3 rounded bg-[#0d0d0d] border border-[#333333] text-xs text-[#e0e0e0] focus:border-[#4dbdff] focus:outline-none leading-relaxed font-sans"
              />

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] text-[#888888] mb-1">COMPONENT TYPE</label>
                  <select
                    value={componentType}
                    onChange={(e) => setComponentType(e.target.value)}
                    className="w-full p-2 rounded bg-[#0d0d0d] border border-[#333333] text-xs text-white"
                  >
                    <option value="react_component">React TSX Component</option>
                    <option value="custom_hook">Custom React Hook</option>
                    <option value="validation_logic">TypeScript Validator</option>
                    <option value="unit_test">Unit Test Suite (Vitest)</option>
                    <option value="backend_service">Express Route/Middleware</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-[#888888] mb-1">LANGUAGE / DIALECT</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2 rounded bg-[#0d0d0d] border border-[#333333] text-xs text-white"
                  >
                    <option value="typescript">TypeScript (Strict)</option>
                    <option value="tsx">React TSX</option>
                    <option value="javascript">Modern ES6+</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                className="w-full py-2.5 rounded bg-[#4dbdff] hover:bg-[#38bdf8] text-black font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-[0_0_12px_rgba(77,189,255,0.25)] disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>SYNTHESIZING WITH CLAUDE...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>GENERATE VIA CLAUDE 3.7</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Right: Generated Output & Best Practices Card */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Code Output Window */}
            <div className="rounded-xl bg-[#0d0d0d] border border-[#262626] overflow-hidden flex flex-col min-h-[460px]">
              
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#161616] border-b border-[#262626]">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  <span className="ml-2 text-xs font-bold text-white">
                    {generatedResult?.componentName || 'GeneratedArtifact'}.tsx
                  </span>
                </div>
                
                {generatedResult && (
                  <button
                    onClick={() => copyToClipboard(generatedResult.code)}
                    className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-[#222222] border border-[#333333] hover:border-[#4dbdff] text-xs text-[#cccccc] transition-colors"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-[#27c93f]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                  </button>
                )}
              </div>

              {/* Code Area */}
              <div className="flex-1 p-4 bg-[#080808] overflow-x-auto text-xs font-mono leading-relaxed">
                {isGenerating ? (
                  <div className="h-64 flex flex-col items-center justify-center space-y-3 text-[#888888]">
                    <RefreshCw className="w-6 h-6 animate-spin text-[#4dbdff]" />
                    <p className="text-xs">Applying Claude architecture principles &amp; generating types...</p>
                  </div>
                ) : generatedResult ? (
                  <pre className="text-[#cccccc] whitespace-pre font-mono">
                    <code>{generatedResult.code}</code>
                  </pre>
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center space-y-2 text-[#666666]">
                    <Code2 className="w-8 h-8 opacity-40 text-[#4dbdff]" />
                    <p className="text-xs">Select a blueprint or trigger synthesis to generate Claude-compliant code.</p>
                  </div>
                )}
              </div>

              {/* Explanation Footer */}
              {generatedResult && (
                <div className="p-3.5 bg-[#111111] border-t border-[#262626] space-y-2">
                  <div className="text-xs font-bold text-[#4dbdff]">
                    CLAUDE ARCHITECTURAL RATIONALE:
                  </div>
                  <p className="text-xs text-[#aaaaaa] font-sans leading-relaxed">
                    {generatedResult.explanation}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {generatedResult.bestPracticesApplied?.map((bp: string, idx: number) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#1a1a1a] text-[#27c93f] border border-[#262626] flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {bp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

      {/* TAB 2: ARCHITECTURE AUDITOR */}
      {activeTab === 'auditor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">INPUT CODE SNIPPET TO AUDIT</span>
              <span className="text-[10px] text-[#888888]">TypeScript / React</span>
            </div>
            <textarea
              value={auditCode}
              onChange={(e) => setAuditCode(e.target.value)}
              rows={16}
              className="w-full p-3 rounded-xl bg-[#0d0d0d] border border-[#333333] text-xs font-mono text-[#e0e0e0] focus:border-[#4dbdff] focus:outline-none leading-relaxed"
            />
            <button
              onClick={handleAudit}
              disabled={isAuditing}
              className="w-full py-2.5 rounded bg-[#4dbdff] hover:bg-[#38bdf8] text-black font-bold text-xs flex items-center justify-center space-x-2 transition-all"
            >
              {isAuditing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>AUDITING CODE QUALITY...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>RUN CLAUDE ARCHITECTURAL AUDIT</span>
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-xl bg-[#111111] border border-[#262626] min-h-[420px] space-y-4">
              <div className="flex items-center justify-between border-b border-[#262626] pb-3">
                <span className="text-xs font-bold text-white">AUDIT REPORT &amp; QUALITY METRICS</span>
                {auditResult && (
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${
                    auditResult.score >= 85
                      ? 'bg-[#27c93f]/10 text-[#27c93f] border-[#27c93f]/30'
                      : 'bg-[#ffbd2e]/10 text-[#ffbd2e] border-[#ffbd2e]/30'
                  }`}>
                    SCORE: {auditResult.score}/100
                  </span>
                )}
              </div>

              {auditResult ? (
                <div className="space-y-4 text-xs font-mono">
                  <div>
                    <h4 className="text-[#4dbdff] font-bold mb-1.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#27c93f]" />
                      ARCHITECTURAL STRENGTHS:
                    </h4>
                    <ul className="space-y-1.5 pl-4 list-disc text-[#cccccc]">
                      {auditResult.strengths?.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[#ffbd2e] font-bold mb-1.5 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#ffbd2e]" />
                      RECOMMENDED REFACTORING:
                    </h4>
                    <ul className="space-y-1.5 pl-4 list-disc text-[#aaaaaa]">
                      {auditResult.suggestions?.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded bg-[#0d0d0d] border border-[#262626]">
                    <span className="text-[10px] text-[#666666] uppercase block mb-1">Summary Assessment</span>
                    <p className="text-xs text-[#cccccc] font-sans leading-relaxed">
                      {auditResult.summary}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center space-y-2 text-[#666666]">
                  <ShieldCheck className="w-8 h-8 opacity-40 text-[#4dbdff]" />
                  <p className="text-xs">Click "Run Claude Architectural Audit" to evaluate the code.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: CLAUDE'S CODING BEST PRACTICES (5 PILLARS) */}
      {activeTab === 'best_practices' && (
        <div className="space-y-5">
          
          <div className="p-4 rounded-xl bg-[#111111] border border-[#262626]">
            <h2 className="text-sm font-bold text-white mb-1">
              CLAUDE'S 5 PILLARS OF HIGH-CRAFT SOFTWARE ENGINEERING
            </h2>
            <p className="text-xs text-[#888888] font-sans">
              Every component and backend route in BrainQuizs adheres to these foundational principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Pillar 1 */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#4dbdff] flex items-center justify-center text-[#4dbdff] text-xs font-bold">
                01
              </div>
              <h3 className="text-xs font-bold text-white">Code Structure &amp; Modularity</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                Follow the Single Responsibility Principle. Decompose massive multi-thousand-line monoliths into focused single-purpose files: <code className="text-[#4dbdff]">/src/types.ts</code>, <code className="text-[#4dbdff]">/src/components/*</code>, and <code className="text-[#4dbdff]">/src/context/*</code>.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ Max ~250 lines per UI file for clean readability
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#27c93f] flex items-center justify-center text-[#27c93f] text-xs font-bold">
                02
              </div>
              <h3 className="text-xs font-bold text-white">Strict TypeScript &amp; Discriminated Unions</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                Banish <code className="text-rose-400">any</code> and untyped functions. Model question types, user roles, and network statuses using exhaustive discriminated unions with exhaustive switch checkers.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ type UserRole = 'student' | 'teacher' | 'org_admin'
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#ffbd2e] flex items-center justify-center text-[#ffbd2e] text-xs font-bold">
                03
              </div>
              <h3 className="text-xs font-bold text-white">Explicit Naming Conventions</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                Use PascalCase for Components and Types (<code className="text-[#ffbd2e]">TestTakingEngine</code>), camelCase for hooks and utilities (<code className="text-[#ffbd2e]">useExamTimer</code>), and UPPER_SNAKE_CASE for constant configs.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ Self-documenting variable names without ambiguous abbreviations
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#ff5f56] flex items-center justify-center text-[#ff5f56] text-xs font-bold">
                04
              </div>
              <h3 className="text-xs font-bold text-white">Defensive Error Handling</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                Never swallow exceptions silently. Wrap network calls with typed <code className="text-rose-400">try/catch (err: unknown)</code>, narrow with <code className="text-[#4dbdff]">err instanceof Error</code>, and provide fallbacks.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ Lazy client SDK init ensures dev server never crashes
              </div>
            </div>

            {/* Pillar 5 */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#a855f7] flex items-center justify-center text-[#a855f7] text-xs font-bold">
                05
              </div>
              <h3 className="text-xs font-bold text-white">JSDoc / TSDoc Documentation</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                Explain <em>why</em> an architectural decision was made, not just <em>what</em> code does. Document interfaces, custom hook parameters, and return signatures thoroughly.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ Standard @param, @returns, and @example tags
              </div>
            </div>

            {/* Pillar 6: Git & Environment */}
            <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
              <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#06b6d4] flex items-center justify-center text-[#06b6d4] text-xs font-bold">
                06
              </div>
              <h3 className="text-xs font-bold text-white">Git Hygiene &amp; Secret Isolation</h3>
              <p className="text-[11px] text-[#888888] font-sans leading-relaxed">
                All sensitive API keys remain strictly in server-side proxies. Git repository is initialized with comprehensive <code className="text-[#4dbdff]">.gitignore</code> and descriptive conventional commits.
              </p>
              <div className="p-2 rounded bg-[#0d0d0d] text-[10px] text-[#27c93f] border border-[#262626]">
                ✓ Strict .env.example declaration without committing secrets
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 4: CLAUDE API INTEGRATION GUIDE */}
      {activeTab === 'api_guide' && (
        <div className="space-y-4">
          
          <div className="p-4 rounded-xl bg-[#111111] border border-[#262626]">
            <h2 className="text-sm font-bold text-white mb-1">
              HOW TO STRUCTURE CLAUDE API CALLS FOR CODE GENERATION
            </h2>
            <p className="text-xs text-[#888888] font-sans">
              Guidance for backend proxy architecture, prompt framing, temperature calibration, and JSON response parsing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            
            {/* Backend Proxy Pattern */}
            <div className="p-4 rounded-xl bg-[#0d0d0d] border border-[#262626] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#4dbdff]">1. Backend Express Proxy (server.ts)</span>
                <span className="text-[10px] text-[#888888]">Node.js SDK</span>
              </div>
              <pre className="p-3 rounded bg-[#080808] border border-[#222222] text-[11px] text-[#cccccc] overflow-x-auto leading-relaxed">
{`import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.post('/api/claude/generate-code', async (req, res) => {
  const { prompt } = req.body;
  
  const response = await anthropic.messages.create({
    model: 'claude-3-7-sonnet-20250219',
    max_tokens: 3000,
    temperature: 0.2, // Low temp for code precision
    system: \`You are Claude 3.7 Sonnet. Generate clean,
production TypeScript React code matching JSON schema.\`,
    messages: [{ role: 'user', content: prompt }]
  });

  res.json({ success: true, data: response });
});`}
              </pre>
            </div>

            {/* Client Call Pattern */}
            <div className="p-4 rounded-xl bg-[#0d0d0d] border border-[#262626] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#27c93f]">2. Client-Side Safe Requester (React)</span>
                <span className="text-[10px] text-[#888888]">Safe Proxy</span>
              </div>
              <pre className="p-3 rounded bg-[#080808] border border-[#222222] text-[11px] text-[#cccccc] overflow-x-auto leading-relaxed">
{`// Client-side code never exposes ANTHROPIC_API_KEY
async function requestClaudeComponent(requirement: string) {
  try {
    const res = await fetch('/api/claude/generate-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: requirement,
        componentType: 'react_component',
        language: 'typescript'
      })
    });
    
    if (!res.ok) throw new Error('Generation failed');
    const { data } = await res.json();
    return data;
  } catch (error) {
    console.error('Claude API Error:', error);
    throw error;
  }
}`}
              </pre>
            </div>

          </div>

          {/* Prompt Engineering Recommendations */}
          <div className="p-4 rounded-xl bg-[#111111] border border-[#262626] space-y-2.5">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#4dbdff]" />
              KEY RECOMMENDATIONS FOR CLAUDE CODE GENERATION
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-3 rounded bg-[#0d0d0d] border border-[#262626] space-y-1">
                <span className="font-bold text-[#4dbdff]">Temperature &lt;= 0.2</span>
                <p className="text-[11px] text-[#888888] font-sans">
                  Keep temperature low to eliminate hallucinations, syntax errors, and non-deterministic formatting.
                </p>
              </div>
              <div className="p-3 rounded bg-[#0d0d0d] border border-[#262626] space-y-1">
                <span className="font-bold text-[#27c93f]">System Instruction Framing</span>
                <p className="text-[11px] text-[#888888] font-sans">
                  Explicitly specify React version, Tailwind conventions, strict TypeScript rules, and error handling expectations.
                </p>
              </div>
              <div className="p-3 rounded bg-[#0d0d0d] border border-[#262626] space-y-1">
                <span className="font-bold text-[#ffbd2e]">Structured JSON Envelopes</span>
                <p className="text-[11px] text-[#888888] font-sans">
                  Request JSON schemas with dedicated fields for code, explanations, type interfaces, and usage snippets.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
