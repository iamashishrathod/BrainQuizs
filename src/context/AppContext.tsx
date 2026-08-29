import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Test, TestAttempt, LeaderboardEntry, AntiCheatEvent, Organization, StudentAnswer } from '../types';
import { USERS, INITIAL_TESTS, INITIAL_ORGS } from '../data/initialData';

interface CandidateInfo {
  name: string;
  roll_no: string;
  nickname?: string;
  mobile?: string;
  avatar: string;
}

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  organizations: Organization[];
  
  // Navigation
  activeView: 'landing' | 'dashboard' | 'test-list' | 'take-test' | 'test-result' | 'leaderboard' | 'builder' | 'grading' | 'analytics' | 'roster' | 'claude-studio';
  setActiveView: (view: 'landing' | 'dashboard' | 'test-list' | 'take-test' | 'test-result' | 'leaderboard' | 'builder' | 'grading' | 'analytics' | 'roster' | 'claude-studio') => void;
  
  // Tests
  tests: Test[];
  addTest: (test: Test) => void;
  updateTest: (test: Test) => void;
  deleteTest: (testId: string) => void;
  
  // Test Taking & Verification
  activeTest: Test | null;
  activeAttempt: TestAttempt | null;
  startTestAttempt: (test: Test) => void;
  startTestAttemptWithCandidate: (test: Test, candidateInfo: CandidateInfo) => void;
  saveAnswer: (questionId: string, response: any, isFlagged?: boolean) => void;
  logAntiCheatEvent: (event: AntiCheatEvent) => void;
  submitTestAttempt: (attemptId: string) => TestAttempt;
  
  // Results & History
  attempts: TestAttempt[];
  selectedAttemptForReview: TestAttempt | null;
  setSelectedAttemptForReview: (attempt: TestAttempt | null) => void;
  gradeShortAnswer: (attemptId: string, questionId: string, marks: number, feedback?: string) => void;
  updateManualGrade: (attemptId: string, questionId: string, marks: number, feedback?: string) => void;
  
  // Leaderboard & Database Management
  leaderboard: LeaderboardEntry[];
  resetAllWebsiteData: () => void;
  
  // Modals & Triggers
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isThemeModalOpen: boolean;
  setIsThemeModalOpen: (open: boolean) => void;
  isShareModalOpen: boolean;
  setIsShareModalOpen: (open: boolean) => void;
  shareTargetTest: Test | null;
  openShareModal: (test: Test) => void;
  isCandidateModalOpen: boolean;
  candidateModalTest: Test | null;
  openCandidateModal: (test: Test) => void;
  closeCandidateModal: () => void;
  
  // Toast notifications
  toastMessage: { text?: string; message?: string; type: 'success' | 'info' | 'warning' | 'error' } | null;
  toast: { text?: string; message?: string; type: 'success' | 'info' | 'warning' | 'error' } | null;
  showToast: (text: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUserState] = useState<User>(() => {
    const saved = localStorage.getItem('bq_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      ...USERS[0],
      roll_no: '4RB-39',
      nickname: 'alex_apex',
      mobile: '9876543210'
    };
  });

  const setCurrentUser = (user: User) => {
    setCurrentUserState(user);
    localStorage.setItem('bq_current_user', JSON.stringify(user));
  };

  const [users, setUsers] = useState<User[]>(USERS);
  const [organizations] = useState<Organization[]>(INITIAL_ORGS);
  const [activeView, setActiveView] = useState<AppContextType['activeView']>('landing');
  
  const [tests, setTests] = useState<Test[]>(() => {
    const saved = localStorage.getItem('bq_tests');
    return saved ? JSON.parse(saved) : INITIAL_TESTS;
  });

  // Start with clean attempts database or restored real submissions
  const [attempts, setAttempts] = useState<TestAttempt[]>(() => {
    const saved = localStorage.getItem('bq_attempts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  const [activeTest, setActiveTest] = useState<Test | null>(null);
  const [activeAttempt, setActiveAttempt] = useState<TestAttempt | null>(null);
  const [selectedAttemptForReview, setSelectedAttemptForReview] = useState<TestAttempt | null>(null);
  const [toastMessage, setToastMessage] = useState<AppContextType['toastMessage']>(null);

  // Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareTargetTest, setShareTargetTest] = useState<Test | null>(null);
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false);
  const [candidateModalTest, setCandidateModalTest] = useState<Test | null>(null);

  // Sync tests to local storage & server db
  useEffect(() => {
    localStorage.setItem('bq_tests', JSON.stringify(tests));
    fetch('/api/db/tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tests)
    }).catch(() => {});
  }, [tests]);

  // Sync attempts to local storage & server db
  useEffect(() => {
    localStorage.setItem('bq_attempts', JSON.stringify(attempts));
    fetch('/api/db/attempts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempts)
    }).catch(() => {});
  }, [attempts]);

  // Check URL Query Parameters on load for shared exam links (e.g. ?testId=xxx)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const testId = params.get('testId');
      if (testId) {
        const found = tests.find(t => t.id === testId);
        if (found) {
          setCandidateModalTest(found);
          setIsCandidateModalOpen(true);
          showToast(`Exam link opened: "${found.title}". Please verify candidate details to begin.`, 'info');
        }
      }
    }
  }, [tests]);

  const showToast = (text: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    setToastMessage({ text, message: text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const setRole = (role: UserRole) => {
    const matched = users.find(u => u.role === role) || {
      ...currentUser,
      role
    };
    setCurrentUser(matched);
    showToast(`Switched persona to: ${role.toUpperCase().replace('_', ' ')} (${matched.name})`, 'info');
  };

  const addTest = (newTest: Test) => {
    setTests(prev => [newTest, ...prev]);
    showToast(`Test "${newTest.title}" published successfully!`, 'success');
  };

  const updateTest = (updatedTest: Test) => {
    setTests(prev => prev.map(t => t.id === updatedTest.id ? updatedTest : t));
    showToast(`Test updated successfully.`, 'info');
  };

  const deleteTest = (testId: string) => {
    setTests(prev => prev.filter(t => t.id !== testId));
    showToast('Test removed.', 'warning');
  };

  const openCandidateModal = (test: Test) => {
    setCandidateModalTest(test);
    setIsCandidateModalOpen(true);
  };

  const closeCandidateModal = () => {
    setIsCandidateModalOpen(false);
    setCandidateModalTest(null);
  };

  const openShareModal = (test: Test) => {
    setShareTargetTest(test);
    setIsShareModalOpen(true);
  };

  const startTestAttemptWithCandidate = (test: Test, candidateInfo: CandidateInfo) => {
    // Update current user info with verified details
    const updatedUser = {
      ...currentUser,
      name: candidateInfo.name,
      roll_no: candidateInfo.roll_no,
      nickname: candidateInfo.nickname || currentUser.nickname,
      mobile: candidateInfo.mobile || currentUser.mobile,
      avatar: candidateInfo.avatar || currentUser.avatar
    };
    setCurrentUser(updatedUser);

    const totalDurationSeconds = test.duration_minutes * 60;
    const newAttempt: TestAttempt = {
      id: `att-${Date.now()}`,
      test_id: test.id,
      test_title: test.title,
      category: test.category,
      user_id: updatedUser.id,
      student_name: candidateInfo.name,
      student_email: updatedUser.email,
      roll_no: candidateInfo.roll_no,
      nickname: candidateInfo.nickname,
      student_mobile: candidateInfo.mobile,
      started_at: new Date().toISOString(),
      status: 'in_progress',
      time_remaining_seconds: totalDurationSeconds,
      total_duration_seconds: totalDurationSeconds,
      score: 0,
      total_marks: test.total_marks,
      answers: {},
      antiCheatLogs: []
    };

    setActiveTest(test);
    setActiveAttempt(newAttempt);
    closeCandidateModal();
    setActiveView('take-test');
    showToast(`Candidate ${candidateInfo.name} (Roll: ${candidateInfo.roll_no}) logged into exam hall.`, 'success');
  };

  const startTestAttempt = (test: Test) => {
    // Route through candidate verification modal first
    openCandidateModal(test);
  };

  const saveAnswer = (questionId: string, response: any, isFlagged = false) => {
    if (!activeAttempt) return;

    setActiveAttempt(prev => {
      if (!prev) return null;
      const existing = prev.answers[questionId] || { question_id: questionId, response: null };
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...existing,
            response,
            is_flagged: isFlagged !== undefined ? isFlagged : existing.is_flagged
          }
        }
      };
    });
  };

  const logAntiCheatEvent = (event: AntiCheatEvent) => {
    if (!activeAttempt) return;
    setActiveAttempt(prev => {
      if (!prev) return null;
      return {
        ...prev,
        antiCheatLogs: [...prev.antiCheatLogs, event]
      };
    });
  };

  // Evaluation & Scoring Engine (with strict negative marking and auto-grading)
  const submitTestAttempt = (attemptId: string): TestAttempt => {
    if (!activeAttempt || !activeTest) {
      throw new Error('No active attempt to submit');
    }

    const completedAt = new Date().toISOString();
    const timeTaken = Math.max(1, activeAttempt.total_duration_seconds - activeAttempt.time_remaining_seconds);

    let totalEarnedScore = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    let hasPendingManualGrading = false;

    const evaluatedAnswers: Record<string, any> = {};

    activeTest.questions.forEach((q) => {
      const studentAnswerObj = activeAttempt.answers[q.id];
      const studentResp = studentAnswerObj?.response;

      if (studentResp === undefined || studentResp === null || studentResp === '') {
        unansweredCount++;
        evaluatedAnswers[q.id] = {
          question_id: q.id,
          response: null,
          is_correct: false,
          marks_awarded: 0,
          graded_by: 'auto'
        };
        return;
      }

      if (q.type === 'mcq' || q.type === 'true_false') {
        const isCorrect = String(studentResp) === String(q.correct_answer);
        if (isCorrect) {
          correctCount++;
          totalEarnedScore += q.marks;
          evaluatedAnswers[q.id] = {
            question_id: q.id,
            response: studentResp,
            is_correct: true,
            marks_awarded: q.marks,
            graded_by: 'auto'
          };
        } else {
          incorrectCount++;
          const penalty = q.negative_marks || (q.marks * (activeTest.negative_marking_ratio || 0.25));
          totalEarnedScore = Math.max(0, totalEarnedScore - penalty);
          evaluatedAnswers[q.id] = {
            question_id: q.id,
            response: studentResp,
            is_correct: false,
            marks_awarded: -penalty,
            graded_by: 'auto'
          };
        }
      } else if (q.type === 'short_answer') {
        hasPendingManualGrading = true;
        evaluatedAnswers[q.id] = {
          question_id: q.id,
          response: studentResp,
          is_correct: undefined,
          marks_awarded: 0,
          graded_by: 'pending_teacher'
        };
      } else {
        evaluatedAnswers[q.id] = {
          question_id: q.id,
          response: studentResp,
          is_correct: true,
          marks_awarded: q.marks,
          graded_by: 'auto'
        };
        correctCount++;
        totalEarnedScore += q.marks;
      }
    });

    const finalPercentage = Number(((totalEarnedScore / activeTest.total_marks) * 100).toFixed(1));

    const finalAttempt: TestAttempt = {
      ...activeAttempt,
      submitted_at: completedAt,
      status: hasPendingManualGrading ? 'submitted' : 'graded',
      score: totalEarnedScore,
      total_marks: activeTest.total_marks,
      time_taken_seconds: timeTaken,
      correct_count: correctCount,
      incorrect_count: incorrectCount,
      unanswered_count: unansweredCount,
      percentage: finalPercentage,
      answers: evaluatedAnswers
    };

    setAttempts(prev => [finalAttempt, ...prev.filter(a => a.id !== finalAttempt.id)]);
    setActiveAttempt(null);
    setSelectedAttemptForReview(finalAttempt);
    setActiveView('test-result');
    showToast(`Exam submitted! Score: ${finalAttempt.score}/${finalAttempt.total_marks} (${finalAttempt.percentage}%). Leaderboard updated.`, 'success');

    return finalAttempt;
  };

  const gradeShortAnswer = (attemptId: string, questionId: string, marks: number, feedback?: string) => {
    setAttempts(prev => prev.map(att => {
      if (att.id !== attemptId) return att;
      const targetTest = tests.find(t => t.id === att.test_id);
      const existingAns = att.answers[questionId];
      const updatedAnswers = {
        ...att.answers,
        [questionId]: {
          ...existingAns,
          marks_awarded: marks,
          is_correct: marks > 0,
          graded_by: 'teacher' as const,
          teacher_feedback: feedback
        }
      };

      let newTotal = 0;
      let allGraded = true;
      (Object.values(updatedAnswers) as StudentAnswer[]).forEach(ans => {
        if (ans.graded_by === 'pending_teacher') allGraded = false;
        newTotal += (ans.marks_awarded || 0);
      });

      const maxM = targetTest?.total_marks || att.total_marks;
      const finalPct = Number(((Math.max(0, newTotal) / maxM) * 100).toFixed(1));

      return {
        ...att,
        score: Math.max(0, newTotal),
        status: allGraded ? 'graded' : 'submitted',
        percentage: finalPct,
        answers: updatedAnswers
      };
    }));
    showToast('Score & feedback recorded successfully!', 'success');
  };

  // Reset/Clear all test attempts for a clean fresh exam cycle
  const resetAllWebsiteData = () => {
    setAttempts([]);
    localStorage.removeItem('bq_attempts');
    fetch('/api/db/reset', { method: 'POST' }).catch(() => {});
    showToast('All previous test attempt data cleared. Leaderboard reset to fresh state.', 'info');
  };

  // Computed Leaderboard: Shows real conducted exam submissions with Roll No and tie breaking
  const leaderboard: LeaderboardEntry[] = React.useMemo(() => {
    const scoredAttempts = attempts.filter(a => a.status === 'graded');
    const sorted = [...scoredAttempts].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if ((a.time_taken_seconds || 9999) !== (b.time_taken_seconds || 9999)) {
        return (a.time_taken_seconds || 9999) - (b.time_taken_seconds || 9999);
      }
      return new Date(b.submitted_at || '').getTime() - new Date(a.started_at).getTime();
    });

    const entries: LeaderboardEntry[] = sorted.map((att, idx) => ({
      rank: idx + 1,
      user_id: att.user_id,
      name: att.student_name,
      roll_no: att.roll_no || (att.user_id === currentUser.id ? currentUser.roll_no : undefined),
      nickname: att.nickname || (att.user_id === currentUser.id ? currentUser.nickname : undefined),
      avatar: att.user_id === currentUser.id ? currentUser.avatar : `https://images.unsplash.com/photo-${1534528741775 + (idx * 12345) % 50000}?w=150&auto=format&fit=crop&q=80`,
      score: att.score,
      total_marks: att.total_marks,
      percentage: att.percentage || Number(((att.score / att.total_marks) * 100).toFixed(1)),
      time_taken_seconds: att.time_taken_seconds || 600,
      test_id: att.test_id,
      test_title: att.test_title,
      date: att.submitted_at ? att.submitted_at.split('T')[0] : new Date().toISOString().split('T')[0],
      is_current_user: att.user_id === currentUser.id
    }));

    return entries;
  }, [attempts, currentUser]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        currentRole: currentUser.role,
        setRole,
        organizations,
        activeView,
        setActiveView,
        tests,
        addTest,
        updateTest,
        deleteTest,
        activeTest,
        activeAttempt,
        startTestAttempt,
        startTestAttemptWithCandidate,
        saveAnswer,
        logAntiCheatEvent,
        submitTestAttempt,
        attempts,
        selectedAttemptForReview,
        setSelectedAttemptForReview,
        gradeShortAnswer,
        updateManualGrade: gradeShortAnswer,
        leaderboard,
        resetAllWebsiteData,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isThemeModalOpen,
        setIsThemeModalOpen,
        isShareModalOpen,
        setIsShareModalOpen,
        shareTargetTest,
        openShareModal,
        isCandidateModalOpen,
        candidateModalTest,
        openCandidateModal,
        closeCandidateModal,
        toastMessage,
        toast: toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
