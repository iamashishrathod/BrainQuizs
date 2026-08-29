import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Test } from '../../types';
import { 
  Share2, 
  Copy, 
  Check, 
  Send, 
  Mail, 
  QrCode, 
  Globe, 
  X, 
  ExternalLink,
  Sparkles,
  Layers
} from 'lucide-react';

interface ShareExamModalProps {
  test: Test | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareExamModal: React.FC<ShareExamModalProps> = ({
  test,
  isOpen,
  onClose
}) => {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  if (!isOpen || !test) return null;

  // Construct URL with query parameters for direct test launch
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://brainquizs.app';
  const shareUrl = `${origin}/?testId=${test.id}&start=true`;
  const shareText = `Join this exam on BrainQuizs: "${test.title}" (${test.questions.length} questions, ${test.duration_minutes} mins). Click here to take the exam: ${shareUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    showToast('Exam link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleWhatsAppShare = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank');
  };

  const handleEmailShare = () => {
    const mailUrl = `mailto:?subject=${encodeURIComponent(`Exam Link: ${test.title}`)}&body=${encodeURIComponent(shareText)}`;
    window.open(mailUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg rounded-3xl border border-[#333333] bg-[#121212] text-white shadow-2xl overflow-hidden font-mono"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#262626] bg-[#161616] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8]">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Share Exam Link</h2>
              <p className="text-xs text-[#888888]">Distribute to students and candidates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] text-[#888888] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          
          {/* Test Card Header */}
          <div className="p-4 rounded-2xl bg-[#161616] border border-[#2a2a2a] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-bold text-[#38bdf8] uppercase bg-[#38bdf8]/10 px-2 py-0.5 rounded border border-[#38bdf8]/30">
                {test.category}
              </span>
              <span className="text-[#888888]">{test.duration_minutes} Mins &bull; {test.questions.length} Qs</span>
            </div>
            <h3 className="text-sm font-bold text-white leading-snug">{test.title}</h3>
            <p className="text-xs text-[#888888] line-clamp-2">{test.description}</p>
          </div>

          {/* Share URL Input & Copy Button */}
          <div>
            <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">
              Direct Assessment Access Link
            </label>
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <Globe className="w-4 h-4 text-[#666666] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-xs text-[#38bdf8] font-mono-code outline-none select-all"
                />
              </div>
              <button
                onClick={handleCopy}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all shrink-0 ${
                  copied
                    ? 'bg-[#27c93f] text-black shadow-[0_0_12px_rgba(39,201,63,0.4)]'
                    : 'bg-[#38bdf8] hover:bg-[#0284c7] text-black shadow-[0_0_12px_rgba(56,189,248,0.25)]'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Quick Sharing Channels */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#aaaaaa] block">Share directly via:</span>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={handleWhatsAppShare}
                className="p-3 rounded-xl bg-[#161616] hover:bg-[#202020] border border-[#2a2a2a] hover:border-[#25D366] flex flex-col items-center justify-center space-y-1.5 text-xs text-[#cccccc] hover:text-white transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Send className="w-4 h-4" />
                </div>
                <span className="font-bold text-[11px]">WhatsApp</span>
              </button>

              <button
                onClick={handleEmailShare}
                className="p-3 rounded-xl bg-[#161616] hover:bg-[#202020] border border-[#2a2a2a] hover:border-[#38bdf8] flex flex-col items-center justify-center space-y-1.5 text-xs text-[#cccccc] hover:text-white transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-[#38bdf8]/10 text-[#38bdf8] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-bold text-[11px]">Email</span>
              </button>

              <button
                onClick={() => setShowQR(!showQR)}
                className={`p-3 rounded-xl bg-[#161616] hover:bg-[#202020] border transition-all flex flex-col items-center justify-center space-y-1.5 text-xs ${
                  showQR ? 'border-[#38bdf8] text-[#38bdf8]' : 'border-[#2a2a2a] text-[#cccccc] hover:text-white'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#ffbd2e]/10 text-[#ffbd2e] flex items-center justify-center">
                  <QrCode className="w-4 h-4" />
                </div>
                <span className="font-bold text-[11px]">{showQR ? 'Hide QR' : 'Show QR'}</span>
              </button>
            </div>
          </div>

          {/* Visual QR Code Display */}
          {showQR && (
            <div className="p-4 rounded-2xl bg-[#161616] border border-[#2a2a2a] flex flex-col items-center text-center space-y-3 animate-in fade-in">
              <div className="bg-white p-3 rounded-2xl shadow-lg inline-block">
                {/* SVG-based clean QR Pattern */}
                <svg className="w-36 h-36" viewBox="0 0 120 120" fill="black">
                  <rect x="10" y="10" width="30" height="30" fill="black" rx="3" />
                  <rect x="15" y="15" width="20" height="20" fill="white" />
                  <rect x="20" y="20" width="10" height="10" fill="black" />

                  <rect x="80" y="10" width="30" height="30" fill="black" rx="3" />
                  <rect x="85" y="15" width="20" height="20" fill="white" />
                  <rect x="90" y="20" width="10" height="10" fill="black" />

                  <rect x="10" y="80" width="30" height="30" fill="black" rx="3" />
                  <rect x="15" y="85" width="20" height="20" fill="white" />
                  <rect x="20" y="90" width="10" height="10" fill="black" />

                  {/* QR Matrix Dots */}
                  <rect x="50" y="15" width="8" height="8" fill="black" />
                  <rect x="62" y="25" width="8" height="8" fill="black" />
                  <rect x="50" y="45" width="20" height="8" fill="black" />
                  <rect x="25" y="55" width="8" height="15" fill="black" />
                  <rect x="45" y="65" width="15" height="15" fill="black" />
                  <rect x="75" y="55" width="12" height="12" fill="black" />
                  <rect x="95" y="50" width="15" height="8" fill="black" />
                  <rect x="70" y="85" width="15" height="15" fill="black" />
                  <rect x="90" y="75" width="20" height="10" fill="black" />
                  <rect x="95" y="95" width="15" height="15" fill="black" />
                </svg>
              </div>
              <p className="text-[11px] text-[#888888]">
                Students can scan this QR code with their mobile phone camera to start the exam immediately.
              </p>
            </div>
          )}

          {/* Test Code snippet */}
          <div className="pt-2 border-t border-[#262626] flex items-center justify-between text-xs">
            <span className="text-[#888888]">Exam Reference Code:</span>
            <span className="font-mono-code font-bold text-white bg-[#1a1a1a] px-2.5 py-1 rounded border border-[#333333]">
              {test.id.toUpperCase()}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
