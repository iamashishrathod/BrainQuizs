import { User, Test, Organization, LeaderboardEntry, TestAttempt } from '../types';

export const INITIAL_ORGS: Organization[] = [
  {
    id: 'org-apex',
    name: 'Apex Institute of Technology',
    plan_tier: 'Enterprise Org',
    billing_status: 'active',
    created_at: '2025-01-10',
    active_students: 1240,
    active_teachers: 38,
    total_tests_conducted: 312,
  },
  {
    id: 'org-stanford-prep',
    name: 'Horizon Academy',
    plan_tier: 'Pro School',
    billing_status: 'active',
    created_at: '2025-03-15',
    active_students: 450,
    active_teachers: 14,
    total_tests_conducted: 86,
  }
];

export const USERS: User[] = [
  {
    id: 'user-student-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@apex.edu',
    role: 'student',
    organization_id: 'org-apex',
    organization_name: 'Apex Institute of Technology',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    joined_at: '2025-02-01',
    department: 'Computer Science'
  },
  {
    id: 'user-teacher-1',
    name: 'Prof. Marcus Vance',
    email: 'marcus.vance@apex.edu',
    role: 'teacher',
    organization_id: 'org-apex',
    organization_name: 'Apex Institute of Technology',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    joined_at: '2025-01-12',
    department: 'Engineering & Computing'
  },
  {
    id: 'user-admin-1',
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@apex.edu',
    role: 'org_admin',
    organization_id: 'org-apex',
    organization_name: 'Apex Institute of Technology',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    joined_at: '2025-01-10',
    department: 'Academic Operations'
  },
  {
    id: 'user-super-1',
    name: 'Devon Hayes',
    email: 'devon@brainquizs.com',
    role: 'super_admin',
    organization_id: 'org-apex',
    organization_name: 'BrainQuizs Global',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    joined_at: '2024-11-01',
    department: 'Platform Core'
  }
];

export const INITIAL_TESTS: Test[] = [
  {
    id: 'test-dsa-101',
    organization_id: 'org-apex',
    created_by: 'user-teacher-1',
    creator_name: 'Prof. Marcus Vance',
    title: 'Data Structures & Algorithms: Midterm Exam',
    description: 'Comprehensive assessment on Binary Trees, Hash Tables, Dynamic Programming, and Graph Traversals.',
    category: 'Computer Science',
    duration_minutes: 20,
    total_marks: 40,
    shuffle_questions: true,
    shuffle_options: true,
    negative_marking_ratio: 0.25,
    start_at: '2026-08-01T09:00:00Z',
    end_at: '2026-09-30T23:59:59Z',
    status: 'published',
    assigned_to: 'CS-101 Students',
    total_attempts: 142,
    average_score: 31.4,
    antiCheatConfig: {
      enableFullscreen: true,
      maxTabSwitches: 3,
      randomizeQuestions: true,
      disableCopyPaste: true
    },
    questions: [
      {
        id: 'q-dsa-1',
        type: 'mcq',
        text: 'What is the average and worst-case time complexity of lookup in a standard Hash Table with a good hash function?',
        options: [
          'Average: O(1), Worst: O(n)',
          'Average: O(log n), Worst: O(n)',
          'Average: O(1), Worst: O(log n)',
          'Average: O(n), Worst: O(n^2)'
        ],
        correct_answer: '0',
        marks: 4,
        negative_marks: 1,
        topic: 'Hash Maps',
        difficulty: 'Easy',
        explanation: 'In a Hash Table with chaining or open addressing, average lookup is constant time O(1), but degenerates to O(n) if all elements collide into the same bucket.'
      },
      {
        id: 'q-dsa-2',
        type: 'mcq',
        text: 'Which algorithm is guaranteed to find the shortest path in a weighted graph with non-negative edge weights?',
        options: [
          'Prim\'s Algorithm',
          'Dijkstra\'s Algorithm',
          'Kruskal\'s Algorithm',
          'Floyd-Warshall (only for trees)'
        ],
        correct_answer: '1',
        marks: 4,
        negative_marks: 1,
        topic: 'Graph Theory',
        difficulty: 'Medium',
        explanation: 'Dijkstra\'s algorithm finds the shortest path between nodes in a graph with non-negative weights using a priority queue.'
      },
      {
        id: 'q-dsa-3',
        type: 'true_false',
        text: 'A Red-Black Tree guarantees that no path from root to leaf is more than twice as long as any other path from root to leaf.',
        options: ['True', 'False'],
        correct_answer: '0',
        marks: 3,
        negative_marks: 0.75,
        topic: 'Balanced Trees',
        difficulty: 'Medium',
        explanation: 'True. By maintaining color properties (root is black, no two consecutive reds, equal black-height), the longest path is at most 2 * shortest path.'
      },
      {
        id: 'q-dsa-4',
        type: 'short_answer',
        text: 'Explain why QuickSort has a worst-case time complexity of O(n^2) and mention one modern pivot selection strategy to prevent this.',
        correct_answer: 'QuickSort degrades to O(n^2) when the chosen pivot is repeatedly the extreme smallest or largest element (e.g. already sorted array with first element as pivot). Modern strategies include Median-of-Three, randomized pivot selection, or Dual-Pivot QuickSort (IntroSort fallback to HeapSort).',
        marks: 6,
        negative_marks: 0,
        topic: 'Sorting Algorithms',
        difficulty: 'Hard',
        explanation: 'Degenerates on unbalanced partitions (1 and n-1 elements at each step). Prevented via Median-of-Three or IntroSort.'
      },
      {
        id: 'q-dsa-5',
        type: 'mcq',
        text: 'In dynamic programming, what two core properties must a problem exhibit to be solved optimally via memoization or tabulation?',
        options: [
          'Optimal Substructure and Overlapping Subproblems',
          'Greedy Choice and Topological Sorting',
          'Divide and Conquer with No State Reuse',
          'Exponential Growth and Monotonic Queue'
        ],
        correct_answer: '0',
        marks: 4,
        negative_marks: 1,
        topic: 'Dynamic Programming',
        difficulty: 'Medium',
        explanation: 'A dynamic programming solution requires optimal substructure (optimal global solution composed of optimal sub-solutions) and overlapping subproblems (same subproblems solved multiple times).'
      },
      {
        id: 'q-dsa-6',
        type: 'mcq',
        text: 'What is the auxiliary space complexity of Breadth-First Search (BFS) on a balanced binary tree with N nodes?',
        options: [
          'O(1)',
          'O(log N)',
          'O(N)',
          'O(N log N)'
        ],
        correct_answer: '2',
        marks: 4,
        negative_marks: 1,
        topic: 'Tree Traversal',
        difficulty: 'Medium',
        explanation: 'The queue in BFS holds the maximum width of the tree, which is N/2 at the leaf level in a balanced binary tree, hence O(N).'
      }
    ]
  },
  {
    id: 'test-cloud-ai',
    organization_id: 'org-apex',
    created_by: 'user-teacher-1',
    creator_name: 'Prof. Marcus Vance',
    title: 'Cloud Systems & GenAI Architecture',
    description: 'Modern architectures: Serverless, Vector Embeddings, RAG Pipelines, and LLM Guardrails.',
    category: 'Cloud & AI',
    duration_minutes: 15,
    total_marks: 30,
    shuffle_questions: false,
    shuffle_options: true,
    negative_marking_ratio: 0.25,
    start_at: '2026-08-10T00:00:00Z',
    end_at: '2026-10-01T00:00:00Z',
    status: 'published',
    assigned_to: 'All Students',
    total_attempts: 98,
    average_score: 24.8,
    antiCheatConfig: {
      enableFullscreen: true,
      maxTabSwitches: 2,
      randomizeQuestions: true,
      disableCopyPaste: true
    },
    questions: [
      {
        id: 'q-ai-1',
        type: 'mcq',
        text: 'In a Retrieval-Augmented Generation (RAG) system, what is the role of the Vector Database?',
        options: [
          'To generate final formatted HTML responses',
          'To perform semantic similarity search over high-dimensional text embeddings',
          'To execute SQL join operations across relational user profiles',
          'To fine-tune transformer weights on every request'
        ],
        correct_answer: '1',
        marks: 5,
        negative_marks: 1.25,
        topic: 'Generative AI',
        difficulty: 'Easy',
        explanation: 'Vector databases store embedding vectors representing document chunks and calculate cosine distance / dot product to retrieve relevant context.'
      },
      {
        id: 'q-ai-2',
        type: 'true_false',
        text: 'Row-Level Security (RLS) in PostgreSQL ensures multi-tenant data isolation at the database engine level even if application code omits an explicit tenant filter.',
        options: ['True', 'False'],
        correct_answer: '0',
        marks: 5,
        negative_marks: 1.25,
        topic: 'Database Architecture',
        difficulty: 'Medium',
        explanation: 'True. Postgres RLS evaluates policies against session security contexts before returning any rows, enforcing tenant boundaries intrinsically.'
      },
      {
        id: 'q-ai-3',
        type: 'mcq',
        text: 'Which model configuration parameter in Gemini 3 series controls reasoning token allocation?',
        options: [
          'thinkingLevel (ThinkingLevel.HIGH / LOW / MINIMAL)',
          'maxReasoningDepth',
          'cot_threshold_multiplier',
          'temperature_decay_rate'
        ],
        correct_answer: '0',
        marks: 5,
        negative_marks: 1.25,
        topic: 'Gemini SDK',
        difficulty: 'Easy',
        explanation: 'The modern @google/genai SDK introduces thinkingLevel inside thinkingConfig for Gemini 3 models.'
      }
    ]
  },
  {
    id: 'test-physics-calc',
    organization_id: 'org-apex',
    created_by: 'user-teacher-1',
    creator_name: 'Prof. Marcus Vance',
    title: 'Applied Engineering Physics & Calculus',
    description: 'Kinematics, Thermodynamics, Vector Fields, and Differential Equations.',
    category: 'Mathematics & Physics',
    duration_minutes: 25,
    total_marks: 50,
    shuffle_questions: true,
    shuffle_options: false,
    negative_marking_ratio: 0.33,
    start_at: '2026-08-01T00:00:00Z',
    end_at: '2026-10-15T00:00:00Z',
    status: 'published',
    assigned_to: 'Engineering Freshmen',
    total_attempts: 76,
    average_score: 38.2,
    antiCheatConfig: {
      enableFullscreen: false,
      maxTabSwitches: 5,
      randomizeQuestions: false,
      disableCopyPaste: true
    },
    questions: [
      {
        id: 'q-phy-1',
        type: 'mcq',
        text: 'A projectile is launched with velocity v at an angle θ to the horizontal. Assuming negligible air resistance, what is the maximum range achieved when θ is:',
        options: ['30°', '45°', '60°', '90°'],
        correct_answer: '1',
        marks: 5,
        negative_marks: 1.65,
        topic: 'Kinematics',
        difficulty: 'Easy',
        explanation: 'Range R = (v^2 * sin(2θ)) / g. The maximum occurs when sin(2θ) = 1, so 2θ = 90° -> θ = 45°.'
      },
      {
        id: 'q-phy-2',
        type: 'mcq',
        text: 'What is the derivative of f(x) = ln(3x^2 + 1) with respect to x?',
        options: [
          '6x / (3x^2 + 1)',
          '1 / (3x^2 + 1)',
          '6 / (3x^2 + 1)',
          '3x / (3x^2 + 1)'
        ],
        correct_answer: '0',
        marks: 5,
        negative_marks: 1.65,
        topic: 'Calculus',
        difficulty: 'Medium',
        explanation: 'Using the chain rule: d/dx[ln(u)] = (1/u) * u\'. Here u = 3x^2 + 1 and u\' = 6x, yielding 6x / (3x^2 + 1).'
      }
    ]
  }
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    user_id: 'user-topper-1',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    score: 39,
    total_marks: 40,
    percentage: 97.5,
    time_taken_seconds: 642,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-20'
  },
  {
    rank: 2,
    user_id: 'user-topper-2',
    name: 'Liam Chen',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    score: 38,
    total_marks: 40,
    percentage: 95.0,
    time_taken_seconds: 710,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-21'
  },
  {
    rank: 3,
    user_id: 'user-topper-3',
    name: 'Sophia Sterling',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    score: 36,
    total_marks: 40,
    percentage: 90.0,
    time_taken_seconds: 815,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-22'
  },
  {
    rank: 4,
    user_id: 'user-student-1',
    name: 'Alex Rivera (You)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    score: 34,
    total_marks: 40,
    percentage: 85.0,
    time_taken_seconds: 890,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-23',
    is_current_user: true
  },
  {
    rank: 5,
    user_id: 'user-topper-4',
    name: 'Rohan Joshi',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    score: 32,
    total_marks: 40,
    percentage: 80.0,
    time_taken_seconds: 940,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-24'
  },
  {
    rank: 6,
    user_id: 'user-topper-5',
    name: 'Hannah Abbott',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    score: 30,
    total_marks: 40,
    percentage: 75.0,
    time_taken_seconds: 1020,
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    date: '2026-08-25'
  }
];

export const INITIAL_ATTEMPTS: TestAttempt[] = [
  {
    id: 'att-prev-1',
    test_id: 'test-dsa-101',
    test_title: 'Data Structures & Algorithms: Midterm Exam',
    category: 'Computer Science',
    user_id: 'user-student-1',
    student_name: 'Alex Rivera',
    student_email: 'alex.rivera@apex.edu',
    started_at: '2026-08-23T14:00:00Z',
    submitted_at: '2026-08-23T14:14:50Z',
    status: 'graded',
    time_remaining_seconds: 310,
    total_duration_seconds: 1200,
    time_taken_seconds: 890,
    score: 34,
    total_marks: 40,
    rank: 4,
    correct_count: 5,
    incorrect_count: 1,
    unanswered_count: 0,
    percentage: 85,
    antiCheatLogs: [
      {
        type: 'tab_switch',
        timestamp: '2026-08-23T14:08:12Z',
        detail: 'User switched window/tab for 3 seconds.'
      }
    ],
    answers: {
      'q-dsa-1': { question_id: 'q-dsa-1', response: '0', is_correct: true, marks_awarded: 4, graded_by: 'auto' },
      'q-dsa-2': { question_id: 'q-dsa-2', response: '1', is_correct: true, marks_awarded: 4, graded_by: 'auto' },
      'q-dsa-3': { question_id: 'q-dsa-3', response: '0', is_correct: true, marks_awarded: 3, graded_by: 'auto' },
      'q-dsa-4': {
        question_id: 'q-dsa-4',
        response: 'QuickSort becomes O(n^2) when partitions are skewed due to extreme pivot picks. Random pivot or median-of-three solves this.',
        is_correct: true,
        marks_awarded: 5,
        graded_by: 'teacher',
        teacher_feedback: 'Well explained! Covered both cause and modern mitigation.'
      },
      'q-dsa-5': { question_id: 'q-dsa-5', response: '0', is_correct: true, marks_awarded: 4, graded_by: 'auto' },
      'q-dsa-6': { question_id: 'q-dsa-6', response: '1', is_correct: false, marks_awarded: -1, graded_by: 'auto' } // incorrect O(log N) instead of O(N)
    }
  }
];
