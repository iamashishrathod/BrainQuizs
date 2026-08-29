import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  User as UserIcon, 
  Phone, 
  Hash, 
  AtSign, 
  Upload, 
  Camera, 
  Check, 
  X, 
  Sparkles,
  Shield,
  Save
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

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  onClose
}) => {
  const { currentUser, setCurrentUser, showToast } = useApp();

  const [name, setName] = useState(currentUser.name || '');
  const [mobile, setMobile] = useState(currentUser.mobile || '');
  const [rollNo, setRollNo] = useState(currentUser.roll_no || '');
  const [nickname, setNickname] = useState(currentUser.nickname || '');
  const [avatar, setAvatar] = useState(currentUser.avatar || PRESET_AVATARS[0]);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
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
          showToast('Profile photo updated!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Name cannot be empty', 'error');
      return;
    }

    const updated = {
      ...currentUser,
      name: name.trim(),
      mobile: mobile.trim() || undefined,
      roll_no: rollNo.trim() || undefined,
      nickname: nickname.trim() || undefined,
      avatar: avatar
    };

    setCurrentUser(updated);
    localStorage.setItem('bq_current_user', JSON.stringify(updated));

    // Save to database endpoint
    fetch('/api/db/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).catch(() => {});

    showToast('Student profile updated successfully!', 'success');
    onClose();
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
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Edit Student Profile</h2>
              <p className="text-xs text-[#888888]">Update identity, nickname, roll no &amp; photo</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] text-[#888888] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5">
          
          {/* Avatar Section */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#161616] border border-[#2a2a2a]">
            <div className="relative group">
              <img
                src={avatar}
                alt="Profile"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#38bdf8]/40 shadow-lg"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px]"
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

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Profile Photo</span>
                <button
                  type="button"
                  onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  className="text-[11px] text-[#38bdf8] hover:underline"
                >
                  {showAvatarPicker ? 'Hide Avatars' : 'Choose Avatar'}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-xl bg-[#222222] hover:bg-[#2e2e2e] border border-[#333333] text-xs font-medium text-[#cccccc] flex items-center space-x-1.5"
                >
                  <Upload className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>Upload Image</span>
                </button>
              </div>

              {showAvatarPicker && (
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

          {/* Form Fields */}
          <div className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">Full Name</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8]"
                />
              </div>
            </div>

            {/* Nickname / Username */}
            <div>
              <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">Nickname / Username</label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="e.g. alex_ninja"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8]"
                />
              </div>
            </div>

            {/* Roll Number & Mobile Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">Roll No</label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="e.g. 4RB-39 or 20"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#aaaaaa] mb-1.5">Mobile Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] border border-[#333333] text-white text-xs outline-none focus:border-[#38bdf8]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#222222] hover:bg-[#2e2e2e] text-xs font-bold text-[#888888] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#38bdf8] hover:bg-[#0284c7] text-black text-xs font-bold flex items-center space-x-2 transition-all shadow-[0_0_12px_rgba(56,189,248,0.25)]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
