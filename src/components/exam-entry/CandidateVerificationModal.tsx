import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Test } from '../../types';
import { 
  ShieldCheck, 
  User, 
  Hash, 
  AtSign, 
  Phone, 
  Camera, 
  Clock, 
  HelpCircle, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  X,
  Sparkles
} from 'lucide-react';

interface CandidateVerificationModalProps {
  test: Test | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmStart: (candidateInfo: {
    name: string;
    roll_no: string;
    nickname?: string;
    mobile?: string;
    avatar: string;
  }) => void;
}

export const CandidateVerificationModal: React.FC<CandidateVerificationModalProps> = ({
  test,
  isOpen,
  onClose,
  onConfirmStart
}) => {
  const { currentUser, showToast } = useApp();
  
  const [fullName, setFullName] = useState(currentUser.name || '');
  const [rollNo, setRollNo] = useState(currentUser.roll_no || '');
  const [nickname, setNickname] = useState(currentUser.nickname || '');
  const [mobile, setMobile] = useState(currentUser.mobile || '');
  const [avatar, setAvatar] = useState(currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');
  const [agreedToRules, setAgreedToRules] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !test) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image size should be less than 5MB', 'warning');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatar(reader.result);
          showToast('Candidate photo captured!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartExam = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      showToast('Candidate Full Name is required before starting the exam', 'error');
      return;
    }

    if (!rollNo.trim()) {
      showToast('Candidate Roll Number (e.g. 4RB-39, 20) is strictly required', 'error');
      return;
    }

    if (!agreedToRules) {
      showToast('You must acknowledge the exam examination terms', 'warning');
      return;
    }

    onConfirmStart({
      name: fullName.trim(),
      roll_no: rollNo.trim(),
      nickname: nickname.trim() || undefined,
      mobile: mobile.trim() || undefined,
      avatar: avatar
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl rounded-3xl border border-[#333333] bg-[#111111] text-white shadow-2xl overflow-hidden font-mono max-h-[90vh] flex flex-col"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#262626] bg-[#161616] flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#27c93f]/10 border border-[#27c93f]/30 flex items-center justify-center text-[#27c93f]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Candidate Exam Verification &amp; Roll Entry
              </h2>
              <p className="text-xs text-[#888888]">
                Verify student identity before entering proctored environment
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] text-[#888888] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleStartExam} className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Assessment Summary Card */}
          <div className="p-4 rounded-2xl bg-[#161616] border border-[#2a2a2a] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/30 px-2 py-0.5 rounded">
                Target Exam
              </span>
              <span className="text-xs text-[#888888]">{test.category}</span>
            </div>
            <h3 className="text-base font-bold text-white leading-snug">
              {test.title}
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#222222] text-xs">
              <div className="flex items-center space-x-1.5 text-[#aaaaaa]">
                <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{test.duration_minutes} Minutes</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[#aaaaaa]">
                <HelpCircle className="w-3.5 h-3.5 text-[#27c93f]" />
                <span>{test.questions.length} Questions</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[#aaaaaa]">
                <Sparkles className="w-3.5 h-3.5 text-[#ffbd2e]" />
                <span>{test.total_marks} Marks</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[#aaaaaa]">
                <AlertTriangle className="w-3.5 h-3.5 text-[#ff5f56]" />
                <span>-{test.negative_marking_ratio * 100}% Penalty</span>
              </div>
            </div>
          </div>

          {/* Candidate Identity Verification Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#aaaaaa] flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#38bdf8]" />
                <span>Student Hall Ticket Details</span>
              </h4>
              <span className="text-[10px] text-[#ff5f56] font-bold">* Required Fields</span>
            </div>

            {/* Photo & Upload Row */}
            <div className="flex items-center gap-4 p-3 rounded-2xl bg-[#161616] border border-[#2a2a2a]">
              <img
                src={avatar}
                alt="Candidate"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#38bdf8]/40 shadow"
              />
              <div className="flex-1 space-y-1">
                <span className="text-xs font-bold text-white block">Candidate Photo</span>
                <p className="text-[11px] text-[#888888]">Will appear on examination leaderboard and score report.</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 rounded-lg bg-[#222222] hover:bg-[#2e2e2e] border border-[#333333] text-[11px] text-[#38bdf8] flex items-center space-x-1 mt-1 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Change / Upload Photo</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#cccccc] mb-1.5">
                  Full Name <span className="text-[#ff5f56]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors font-bold"
                  />
                </div>
              </div>

              {/* Roll Number (e.g. 4RB-39, 20) */}
              <div>
                <label className="block text-xs font-bold text-[#cccccc] mb-1.5">
                  Roll No / Student ID <span className="text-[#ff5f56]">*</span>
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="e.g. 4RB-39 or 20"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors font-bold tracking-wider"
                  />
                </div>
                <p className="text-[10px] text-[#888888] mt-1">Example format: 4RB-39, 20, CS-2026-042</p>
              </div>

              {/* Nick Name / Username */}
              <div>
                <label className="block text-xs font-bold text-[#cccccc] mb-1.5">
                  Nickname / Screen Handle (Optional)
                </label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="e.g. alex_ninja"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold text-[#cccccc] mb-1.5">
                  Mobile Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Anti-cheat and Rules Checkbox */}
          <div className="p-3.5 rounded-2xl bg-[#161616] border border-[#2a2a2a]">
            <label className="flex items-start space-x-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreedToRules}
                onChange={(e) => setAgreedToRules(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#27c93f] rounded"
              />
              <span className="text-xs text-[#cccccc] leading-relaxed">
                I certify that I am the registered candidate (<strong className="text-white">{fullName || 'Student'}</strong>, Roll: <strong className="text-white">{rollNo || 'Pending'}</strong>). I agree to abide by anti-cheat rules, fullscreen mode, and negative marking constraints.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#1f1f1f] hover:bg-[#282828] text-xs font-bold text-[#888888] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#27c93f] hover:bg-[#20a834] text-black text-xs font-bold flex items-center space-x-2 transition-all shadow-[0_0_15px_rgba(39,201,63,0.3)] cursor-pointer"
            >
              <span>Confirm Identity &amp; Enter Exam</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
