import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  User as UserIcon, 
  Phone, 
  Hash, 
  AtSign, 
  Upload, 
  Check, 
  Sparkles, 
  X, 
  GraduationCap, 
  ArrowRight,
  Camera,
  Layers
} from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
];

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'edit_profile';
}

export const StudentAuthModal: React.FC<StudentAuthModalProps> = ({ 
  isOpen, 
  onClose,
  initialMode = 'login'
}) => {
  const { currentUser, setCurrentUser, showToast } = useApp();
  const [name, setName] = useState(currentUser.name || '');
  const [mobile, setMobile] = useState(currentUser.mobile || '');
  const [rollNo, setRollNo] = useState(currentUser.roll_no || '');
  const [nickname, setNickname] = useState(currentUser.nickname || '');
  const [avatar, setAvatar] = useState(currentUser.avatar || PRESET_AVATARS[0]);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
          showToast('Profile photo updated successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveOrLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Please enter your Full Name', 'warning');
      return;
    }

    if (!mobile.trim()) {
      showToast('Please enter your Mobile Number', 'warning');
      return;
    }

    // Clean mobile number validation (at least 6 digits)
    const cleanMobile = mobile.replace(/\D/g, '');
    if (cleanMobile.length < 6) {
      showToast('Please enter a valid mobile number', 'warning');
      return;
    }

    const updatedUser = {
      ...currentUser,
      id: currentUser.id || `student-${Date.now()}`,
      name: name.trim(),
      mobile: mobile.trim(),
      roll_no: rollNo.trim() || undefined,
      nickname: nickname.trim() || name.trim().split(' ')[0].toLowerCase(),
      avatar: avatar,
      role: 'student' as const,
      email: currentUser.email || `${name.toLowerCase().replace(/\s+/g, '.') || 'student'}@apex.edu`
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('bq_current_user', JSON.stringify(updatedUser));
    
    // Save to database endpoint if server is available
    fetch('/api/db/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    }).catch(() => {/* offline tolerant */});

    showToast(`Welcome ${updatedUser.name}! Student Profile Saved (No OTP required).`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg rounded-3xl border border-[#333333] bg-[#121212] text-white shadow-2xl overflow-hidden font-mono"
        style={{ backgroundColor: 'var(--bq-surface-1)', borderColor: 'var(--bq-border)' }}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#262626] bg-[#181818]/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {initialMode === 'edit_profile' ? 'Edit Student Profile' : 'Student Quick Login'}
              </h2>
              <p className="text-xs text-[#888888]">
                Login with Name &amp; Mobile Number &bull; No OTP Required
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

        {/* Modal Body / Form */}
        <form onSubmit={handleSaveOrLogin} className="p-6 space-y-5">
          
          {/* Avatar Section with Upload & Presets */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-[#161616] border border-[#2a2a2a]">
            <div className="relative group">
              <img
                src={avatar}
                alt="Student Profile"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#38bdf8]/40 shadow-lg"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px]"
                title="Upload Photo"
              >
                <Camera className="w-5 h-5 mb-0.5" />
                <span>Upload</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Profile Photo</span>
                <button
                  type="button"
                  onClick={() => setIsEditingAvatar(!isEditingAvatar)}
                  className="text-[11px] text-[#38bdf8] hover:underline"
                >
                  {isEditingAvatar ? 'Close Avatars' : 'Choose Avatar'}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-xl bg-[#222222] hover:bg-[#2e2e2e] border border-[#333333] text-xs font-medium text-[#cccccc] flex items-center space-x-1.5 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>Upload Image</span>
                </button>
              </div>

              {isEditingAvatar && (
                <div className="pt-2 flex flex-wrap gap-2 animate-in fade-in">
                  {PRESET_AVATARS.map((pAv, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAvatar(pAv)}
                      className={`w-8 h-8 rounded-lg overflow-hidden border-2 transition-all ${
                        avatar === pAv ? 'border-[#38bdf8] scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={pAv} alt={`preset-${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Form Inputs */}
          <div className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">
                Full Name <span className="text-[#ff5f56]">*</span>
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                />
              </div>
            </div>

            {/* Mobile Number (No OTP Required) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#aaaaaa]">
                  Mobile Number <span className="text-[#ff5f56]">*</span>
                </label>
                <span className="text-[10px] text-[#27c93f] bg-[#27c93f]/10 border border-[#27c93f]/30 px-1.5 py-0.5 rounded font-bold">
                  Direct Login (No OTP)
                </span>
              </div>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. 9876543210 or +91 9876543210"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                />
              </div>
            </div>

            {/* Roll Number & Nickname Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Roll Number */}
              <div>
                <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">
                  Roll No (Exam Code)
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="e.g. 4RB-39 or 20"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                  />
                </div>
              </div>

              {/* Nickname / Username */}
              <div>
                <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">
                  Nick Name / Username
                </label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="e.g. @alex_apex"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Demo Switcher / Preset Students */}
          <div className="pt-2 border-t border-[#262626]">
            <span className="text-[10px] text-[#666666] uppercase tracking-wider block mb-2 font-bold">
              Quick One-Click Test Accounts:
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { name: 'Alex Rivera', mobile: '9876543210', roll: '4RB-39', nick: 'alex_code' },
                { name: 'Priya Sharma', mobile: '9812345678', roll: '20', nick: 'priya_20' },
                { name: 'Marcus Vance', mobile: '9900112233', roll: '4RB-12', nick: 'marcus_v' }
              ].map(acc => (
                <button
                  key={acc.name}
                  type="button"
                  onClick={() => {
                    setName(acc.name);
                    setMobile(acc.mobile);
                    setRollNo(acc.roll);
                    setNickname(acc.nick);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] border border-[#333333] text-[11px] text-[#aaaaaa] hover:text-white transition-colors"
                >
                  {acc.name} ({acc.roll})
                </button>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#38bdf8] hover:bg-[#0284c7] text-black font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-[0_0_15px_rgba(56,189,248,0.25)]"
            >
              <span>{initialMode === 'edit_profile' ? 'Save Profile Changes' : 'Confirm & Enter Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
