export type UserRole = 'student' | 'teacher' | 'org_admin' | 'super_admin';
export type AppTheme = 'black' | 'white' | 'navy' | 'emerald';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  roll_no?: string;
  nickname?: string;
  role: UserRole;
  organization_id: string;
  organization_name: string;
  avatar: string;
  joined_at: string;
  department?: string;
}

export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'match';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface MatchingPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  bank_id?: string;
  type: QuestionType;
  text: string;
  options?: string[]; // for MCQ
  match_pairs?: { left: string; right: string }[]; // for match questions
  correct_answer: string | string[] | boolean; // index or text or true/false
  marks: number;
  negative_marks: number;
  image_url?: string;
  explanation?: string;
  topic?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  created_by?: string;
}

export interface Test {
  id: string;
  organization_id: string;
  created_by: string;
  creator_name: string;
  title: string;
  description: string;
  category: string;
  duration_minutes: number;
  total_marks: number;
  shuffle_questions: boolean;
  shuffle_options: boolean;
  negative_marking_ratio: number; // e.g. 0.25 means 25% of marks deducted for wrong
  start_at: string;
  end_at: string;
  status: 'draft' | 'published' | 'archived';
  questions: Question[];
  assigned_to?: string; // 'All Students', 'CS-101', etc.
  total_attempts?: number;
  average_score?: number;
  antiCheatConfig: {
    enableFullscreen: boolean;
    maxTabSwitches: number;
    randomizeQuestions: boolean;
    disableCopyPaste: boolean;
  };
}

export interface TestAnswerState {
  question_id: string;
  response: any; // string, number, boolean, or array
  is_flagged?: boolean;
  is_correct?: boolean;
  marks_awarded?: number;
  graded_by?: 'auto' | 'teacher' | 'pending_teacher';
  teacher_feedback?: string;
}

export type StudentAnswer = TestAnswerState;

export interface AntiCheatEvent {
  type: 'fullscreen_exit' | 'tab_switch' | 'copy_attempt' | 'right_click';
  timestamp: string;
  detail: string;
}

export interface TestAttempt {
  id: string;
  test_id: string;
  test_title: string;
  category: string;
  user_id: string;
  student_name: string;
  student_email: string;
  roll_no?: string;
  nickname?: string;
  student_mobile?: string;
  started_at: string;
  submitted_at?: string;
  status: 'in_progress' | 'submitted' | 'graded';
  time_remaining_seconds: number;
  total_duration_seconds: number;
  time_taken_seconds?: number;
  score: number;
  total_marks: number;
  rank?: number;
  answers: Record<string, TestAnswerState>;
  antiCheatLogs: AntiCheatEvent[];
  correct_count?: number;
  incorrect_count?: number;
  unanswered_count?: number;
  percentage?: number;
}

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  name: string;
  roll_no?: string;
  nickname?: string;
  avatar: string;
  score: number;
  total_marks: number;
  percentage: number;
  time_taken_seconds: number;
  test_id: string;
  test_title: string;
  date: string;
  is_current_user?: boolean;
}

export interface Organization {
  id: string;
  name: string;
  plan_tier: 'Free Trial' | 'Pro School' | 'Enterprise Org';
  billing_status: 'active' | 'trial' | 'past_due';
  created_at: string;
  active_students: number;
  active_teachers: number;
  total_tests_conducted: number;
}
