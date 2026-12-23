const API_BASE = 'http://localhost:8000';
let backendOnline = false;

const SYSTEM_CONFIG = {
  highRiskThreshold: 60,
  medRiskThreshold: 30,
  minAttendance: 75
};

const STUDENTS = {
  aarav: {
    id: 'aarav',
    name: 'Aarav Sharma',
    term: 'B.Tech Computer Science • Semester 5',
    subtext: 'Your learning momentum is strong! Keep attendance above target and complete today’s micro-challenge to stay on an A-grade trajectory.',
    performance: 86.4, delta: '+3.2%', gpa: '8.9 / 10',
    attendance: 91, assignments: 94, assignmentsCount: '17/18 Done', assignmentsDue: '1 upcoming lab due in 2 days',
    studyHours: 18.5, quizAvg: 84, lmsScore: 82,
    xp: 2450, level: 8, rankTitle: 'Scholar Explorer', streak: 12,
    challengeDone: false,
    challengeTitle: 'Complete 25-Min Algorithms Revision Sprint',
    challengeDesc: 'Review Dynamic Programming recurrence notes and solve 2 practice MCQs to strengthen your lowest-scoring topic.',
    badges: [
      { name: '10-Day Streak', icon: 'flame', unlocked: true, color: 'text-amberBrand bg-amberBrand/10' },
      { name: '90% Attendance', icon: 'calendar-check', unlocked: true, color: 'text-emeraldBrand bg-emeraldBrand/10' },
      { name: 'Lab Finisher', icon: 'code-2', unlocked: true, color: 'text-primary bg-primary/10' },
      { name: 'Early Bird', icon: 'sunrise', unlocked: true, color: 'text-sky-600 bg-sky-100' },
      { name: 'Quiz Master', icon: 'award', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Peer Mentor', icon: 'users', unlocked: false, color: 'text-slate-400 bg-slate-100' },
    ],
    trendActual: [76, 79, 81, 83, 85, 86.4, null, null],
    trendForecast: [null, null, null, null, null, 86.4, 88.2, 90.1],
    subjects: [
      { name: 'Data Structures', score: 91 }, { name: 'Database Systems', score: 88 },
      { name: 'Operating Sys', score: 82 }, { name: 'Machine Learning', score: 93 }, { name: 'Computer Net.', score: 68 }
    ],
    weeklyActivity: [2.5, 3.0, 2.2, 3.4, 2.8, 2.6, 2.0],
    insights: [
      { type: 'success', title: 'High Momentum in ML & Data Structures', desc: 'Top 10% of cohort in practical coding labs.' },
      { type: 'warning', title: 'Watch Computer Networks (68%)', desc: 'Quiz 3 score dipped by 9%. Recommended: 45-min TCP/IP recap.' },
      { type: 'info', title: 'Consistent Morning Study Pattern', desc: 'Submission timeliness boosts predicted GPA by +0.4.' }
    ],
    weaknesses: [
      { topic: 'Computer Networks — Subnetting & Routing', score: '68%', tip: 'Practice 5 CIDR subnetting drills before Friday.' },
      { topic: 'Operating Systems — Deadlock Avoidance', score: '74%', tip: 'Watch the 12-min Banker’s Algorithm visual walkthrough.' }
    ],
    habitTasks: [
      { text: 'Solve 3 Computer Networks past quiz problems', done: true },
      { text: 'Attend Thursday Operating Systems lab session', done: false },
      { text: 'Complete 25-min Pomodoro focused revision', done: false }
    ],
    careers: [
      { title: 'Machine Learning Engineer', match: 94, salary: '₹14–24 LPA', skills: ['Python & PyTorch', 'DSA', 'Linear Algebra'], gap: 'Complete Capstone MLOps Deployment Module' },
      { title: 'Full-Stack Software Engineer', match: 89, salary: '₹10–18 LPA', skills: ['DSA', 'SQL & DBMS', 'System Design'], gap: 'Strengthen Computer Networks & HTTP protocols' },
      { title: 'Data Scientist', match: 86, salary: '₹12–20 LPA', skills: ['Statistical Modeling', 'SQL', 'Visualization'], gap: 'Practice A/B testing case studies' }
    ]
  },

  priya: {
    id: 'priya',
    name: 'Priya Nair',
    term: 'B.Tech Computer Science • Semester 5',
    subtext: 'You have strong creative problem-solving skills, but missing 2 recent quizzes lowered your trajectory. Complete this week’s recovery plan.',
    performance: 71.2, delta: '-2.8%', gpa: '7.1 / 10',
    attendance: 76, assignments: 78, assignmentsCount: '14/18 Done', assignmentsDue: '2 overdue lab worksheets',
    studyHours: 11.0, quizAvg: 69, lmsScore: 62,
    xp: 1420, level: 5, rankTitle: 'Steady Climber', streak: 4,
    challengeDone: false,
    challengeTitle: 'Submit Overdue DBMS Lab #4 + Quick Quiz',
    challengeDesc: 'Closing pending assignments reduces your AI Academic Risk probability by 14% immediately.',
    badges: [
      { name: 'Code Sprinter', icon: 'code-2', unlocked: true, color: 'text-primary bg-primary/10' },
      { name: 'Comeback Kid', icon: 'trending-up', unlocked: true, color: 'text-emeraldBrand bg-emeraldBrand/10' },
      { name: '10-Day Streak', icon: 'flame', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: '90% Attendance', icon: 'calendar-check', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Quiz Master', icon: 'award', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Peer Mentor', icon: 'users', unlocked: false, color: 'text-slate-400 bg-slate-100' },
    ],
    trendActual: [78, 76, 75, 73, 72, 71.2, null, null],
    trendForecast: [null, null, null, null, null, 71.2, 73.5, 76.0],
    subjects: [
      { name: 'Data Structures', score: 74 }, { name: 'Database Systems', score: 63 },
      { name: 'Operating Sys', score: 69 }, { name: 'Machine Learning', score: 81 }, { name: 'Computer Net.', score: 66 }
    ],
    weeklyActivity: [1.5, 2.0, 1.0, 1.8, 2.2, 1.5, 1.0],
    insights: [
      { type: 'warning', title: 'Attendance Near Threshold (76%)', desc: 'Dropping below institutional floor triggers warning.' },
      { type: 'warning', title: '2 Pending DBMS Assignments', desc: 'Submitting late work recovers up to +4.5% overall score.' },
      { type: 'success', title: 'Strong Aptitude in Machine Learning (81%)', desc: 'Leverage visual learning modules across other courses.' }
    ],
    weaknesses: [
      { topic: 'Database Systems — Normalization & Joins', score: '63%', tip: 'Complete interactive SQL sandbox exercises (30 mins).' },
      { topic: 'Computer Networks — Transport Layer', score: '66%', tip: 'Schedule 1 peer-study session this week.' }
    ],
    habitTasks: [
      { text: 'Upload pending DBMS Lab Worksheet #4', done: false },
      { text: 'Attend all morning lectures for 5 consecutive days', done: false },
      { text: 'Complete 20-min SQL Joins flashcard review', done: true }
    ],
    careers: [
      { title: 'UI/UX & Frontend Engineer', match: 91, salary: '₹8–16 LPA', skills: ['Product Thinking', 'JavaScript', 'ML UX'], gap: 'Build 2 interactive dashboard portfolio projects' },
      { title: 'AI Product Analyst', match: 85, salary: '₹9–17 LPA', skills: ['Applied ML', 'User Research', 'SQL'], gap: 'Improve SQL query optimization speed' },
      { title: 'QA Automation Engineer', match: 80, salary: '₹7–13 LPA', skills: ['Testing Frameworks', 'Scripting', 'Debugging'], gap: 'Strengthen OS & Networking fundamentals' }
    ]
  },

  rohan: {
    id: 'rohan',
    name: 'Rohan Verma',
    term: 'B.Tech Computer Science • Semester 5',
    subtext: 'Early-Warning Alert: Low attendance (61%) and missed assessments put your semester pass status at risk. Let’s take small steps today.',
    performance: 54.8, delta: '-6.5%', gpa: '5.6 / 10',
    attendance: 61, assignments: 55, assignmentsCount: '10/18 Done', assignmentsDue: '4 overdue • Faculty support unlocked',
    studyHours: 5.5, quizAvg: 52, lmsScore: 38,
    xp: 680, level: 3, rankTitle: 'Reset Mode', streak: 1,
    challengeDone: false,
    challengeTitle: 'Book 15-Min Advisor Check-In & Watch Recap',
    challengeDesc: 'Reconnecting with your mentor and completing 1 short quiz will kick-start your recovery streak.',
    badges: [
      { name: 'First Step', icon: 'footprints', unlocked: true, color: 'text-primary bg-primary/10' },
      { name: '10-Day Streak', icon: 'flame', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: '90% Attendance', icon: 'calendar-check', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Lab Finisher', icon: 'code-2', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Quiz Master', icon: 'award', unlocked: false, color: 'text-slate-400 bg-slate-100' },
      { name: 'Peer Mentor', icon: 'users', unlocked: false, color: 'text-slate-400 bg-slate-100' },
    ],
    trendActual: [66, 63, 61, 58, 56, 54.8, null, null],
    trendForecast: [null, null, null, null, null, 54.8, 59.5, 65.0],
    subjects: [
      { name: 'Data Structures', score: 52 }, { name: 'Database Systems', score: 58 },
      { name: 'Operating Sys', score: 49 }, { name: 'Machine Learning', score: 62 }, { name: 'Computer Net.', score: 53 }
    ],
    weeklyActivity: [1.0, 0.5, 1.2, 0.5, 1.0, 0.8, 0.5],
    insights: [
      { type: 'danger', title: 'High Risk: Attendance at 61%', desc: 'Immediate attendance recovery required to avoid exam debarment.' },
      { type: 'danger', title: 'LMS Inactivity Spike (9 Days)', desc: 'Zero video/quiz engagement over past week.' },
      { type: 'info', title: 'Peer Tutoring Match Available', desc: 'AI matched you with Aarav S. for Operating Systems prep.' }
    ],
    weaknesses: [
      { topic: 'Operating Systems — Process Scheduling', score: '49%', tip: 'Start with 10-min visual summary + 3 basic MCQs.' },
      { topic: 'Data Structures — Trees & Graphs', score: '52%', tip: 'Attend Wednesday remedial lab with faculty.' }
    ],
    habitTasks: [
      { text: 'Confirm 1-on-1 faculty mentoring slot for Thursday', done: false },
      { text: 'Attend next 3 consecutive lectures (no skips)', done: false },
      { text: 'Submit 1 overdue Operating Systems worksheet', done: false }
    ],
    careers: [
      { title: 'Cloud Support Associate', match: 78, salary: '₹6–11 LPA', skills: ['Linux Basics', 'Troubleshooting', 'Scripting'], gap: 'Stabilize Operating Systems & Attendance first' },
      { title: 'Technical Implementation Specialist', match: 75, salary: '₹6–10 LPA', skills: ['SQL', 'Client Solutions', 'APIs'], gap: 'Complete Database Systems fundamentals' },
      { title: 'Junior Web Developer', match: 72, salary: '₹5–9 LPA', skills: ['HTML/CSS/JS', 'Git', 'REST APIs'], gap: 'Build consistency with 10+ study hrs/week' }
    ]
  }
};

const TEACHER_ROSTER = [
  { name: 'Rohan Verma', id: 'CS-2041', attendance: 61, avg: 54.8, riskProb: 81, signal: 'Attendance < 65% & 4 missed labs' },
  { name: 'Kabir Mehta', id: 'CS-2019', attendance: 64, avg: 58.2, riskProb: 76, signal: '11 days LMS inactivity + quiz drop' },
  { name: 'Sneha Kulkarni', id: 'CS-2088', attendance: 67, avg: 60.5, riskProb: 71, signal: 'Consecutive failing marks in OS & CN' },
  { name: 'Priya Nair', id: 'CS-2034', attendance: 76, avg: 71.2, riskProb: 42, signal: '2 overdue DBMS assignments' },
  { name: 'Devansh Joshi', id: 'CS-2055', attendance: 78, avg: 73.0, riskProb: 38, signal: 'Erratic weekly study hours' },
  { name: 'Ananya Rao', id: 'CS-2007', attendance: 95, avg: 91.4, riskProb: 6, signal: 'All metrics healthy' },
  { name: 'Aarav Sharma', id: 'CS-2012', attendance: 91, avg: 86.4, riskProb: 11, signal: 'Slight dip in Computer Networks' }
];

const ADMIN_USERS = [
  { name: 'Prof. Vikram Deshmukh', email: 'v.deshmukh@edupredict.edu', role: 'Faculty', dept: 'Computer Science', active: true },
  { name: 'Dr. Kavita Sen', email: 'k.sen@edupredict.edu', role: 'Admin', dept: 'Academic Affairs', active: true },
  { name: 'Aarav Sharma', email: 'aarav.s@edupredict.edu', role: 'Student', dept: 'Computer Science', active: true },
  { name: 'Priya Nair', email: 'priya.n@edupredict.edu', role: 'Student', dept: 'Computer Science', active: true },
  { name: 'Rohan Verma', email: 'rohan.v@edupredict.edu', role: 'Student', dept: 'Computer Science', active: true },
  { name: 'Prof. Arjun Menon', email: 'a.menon@edupredict.edu', role: 'Faculty', dept: 'AI & Data Science', active: false }
];

const ADMIN_AUDIT_LOGS = [
  { time: '10 mins ago', title: 'Automated Nudge Sent', desc: '14 high-risk attendance alerts dispatched via LMS.', badge: 'Alert', color: 'bg-crimsonBrand/10 text-crimsonBrand' },
  { time: '2 hrs ago', title: 'Nightly Feature Sync', desc: '1,390 student attendance & quiz logs ingested.', badge: 'Pipeline', color: 'bg-emeraldBrand/10 text-emeraldBrand' },
  { time: 'Yesterday', title: 'Role Provisioned', desc: 'Added Prof. Vikram Deshmukh as CS Cohort Advisor.', badge: 'IAM', color: 'bg-primary/10 text-primary' }
];

let currentStudentId = 'aarav';
let totalCampusUsers = 1482;
let charts = { trend: null, subject: null, activity: null, teacherDonut: null, adminDept: null };

// CHECK PYTHON BACKEND AVAILABILITY
async function checkBackend() {
  try {
    const res = await fetch(`${API_BASE}/api/health`, { method: 'GET' });
    if (res.ok) {
      backendOnline = true;
      document.getElementById('backend-status-text').textContent = 'Python ML API Live';
      const badge = document.getElementById('sim-engine-badge');
      if (badge) badge.textContent = 'Scikit-Learn API';
    }
  } catch {
    backendOnline = false;
  }
}

// LANDING <-> APP NAVIGATION
function enterPortal(targetView = 'dashboard', studentId = null) {
  if (studentId) {
    currentStudentId = studentId;
    document.getElementById('student-switcher').value = studentId;
  }
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  switchView(targetView);
  renderAllStudentViews();
}

function backToLanding() {
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('landing-page').classList.remove('hidden');
  lucide.createIcons();
}

function openLoginModal() {
  document.getElementById('login-modal').classList.remove('hidden');
  document.getElementById('login-modal').classList.add('flex');
  lucide.createIcons();
}

function closeLoginModal() {
  document.getElementById('login-modal').classList.add('hidden');
  document.getElementById('login-modal').classList.remove('flex');
}

function prefillLoginEmail() {
  const val = document.getElementById('login-role-select').value;
  const map = {
    'student-aarav': 'aarav.s@edupredict.edu',
    'student-priya': 'priya.n@edupredict.edu',
    'student-rohan': 'rohan.v@edupredict.edu',
    'teacher': 'v.deshmukh@edupredict.edu',
    'admin': 'k.sen@edupredict.edu'
  };
  document.getElementById('login-email').value = map[val];
}

function handleLogin() {
  const val = document.getElementById('login-role-select').value;
  closeLoginModal();
  if (val.startsWith('student-')) {
    enterPortal('dashboard', val.replace('student-', ''));
  } else if (val === 'teacher') {
    enterPortal('teacher');
  } else {
    enterPortal('admin');
  }
  showToast('Signed In', 'Welcome to EduPredict AI Workspace.', 'success');
}

function classifyRisk(prob) {
  if (prob >= SYSTEM_CONFIG.highRiskThreshold) return 'High';
  if (prob >= SYSTEM_CONFIG.medRiskThreshold) return 'Medium';
  return 'Low';
}

function computeRiskModelLocal(att, ass, hrs, quiz, lms) {
  const hrsNorm = Math.min(100, (hrs / 22) * 100);
  const predictedScore = (0.24 * att) + (0.25 * ass) + (0.15 * hrsNorm) + (0.26 * quiz) + (0.10 * lms);
  const z = (predictedScore - 68) * 0.14;
  const successProb = Math.round((1 / (1 + Math.exp(-z))) * 100);
  const riskProb = Math.max(3, Math.min(97, 100 - successProb));
  return { predictedScore: predictedScore.toFixed(1), riskProb, successProb, level: classifyRisk(riskProb) };
}

function switchView(viewName) {
  const views = ['dashboard', 'predictor', 'habits', 'careers', 'teacher', 'admin'];
  views.forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('hidden', v !== viewName);
    const navBtn = document.getElementById(`nav-${v}`);
    if (navBtn) navBtn.classList.toggle('active', v === viewName);
  });

  const titles = {
    dashboard: 'Student Success Overview',
    predictor: 'AI Risk & What-If Simulator',
    habits: 'Personalized Study Coach',
    careers: 'AI Career Pathfinder',
    teacher: 'Educator Early-Warning Portal',
    admin: 'Institution Administration & ML Ops'
  };
  document.getElementById('header-breadcrumb').textContent = titles[viewName];

  if (viewName === 'teacher') { renderTeacherCharts(); renderTeacherTable(); }
  else if (viewName === 'admin') { renderAdminPortal(); }
  else if (viewName === 'dashboard') { renderStudentCharts(STUDENTS[currentStudentId]); }

  if (window.innerWidth < 1024) toggleMobileSidebar(false);
  lucide.createIcons();
}

function toggleMobileSidebar(force) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const open = force !== undefined ? force : sidebar.classList.contains('-translate-x-full');
  sidebar.classList.toggle('-translate-x-full', !open);
  backdrop.classList.toggle('hidden', !open);
}

function selectStudent(id) {
  currentStudentId = id;
  renderAllStudentViews();
}

function renderAllStudentViews() {
  const s = STUDENTS[currentStudentId];
  const model = computeRiskModelLocal(s.attendance, s.assignments, s.studyHours, s.quizAvg, s.lmsScore);

  document.getElementById('topbar-xp').textContent = `${s.xp.toLocaleString()} XP`;
  document.getElementById('topbar-streak').textContent = `${s.streak}d Streak`;
  document.getElementById('welcome-term').textContent = s.term;
  document.getElementById('welcome-heading').textContent = `Welcome back, ${s.name.split(' ')[0]}! 👋`;
  document.getElementById('welcome-subtext').textContent = s.subtext;

  document.getElementById('hero-level').textContent = s.level;
  document.getElementById('hero-rank-title').textContent = s.rankTitle;
  document.getElementById('hero-xp').textContent = s.xp.toLocaleString();
  document.getElementById('hero-streak').textContent = `${s.streak} Days`;

  const xpInLevel = s.xp % 500;
  document.getElementById('hero-xp-next').textContent = `${xpInLevel} / 500 XP to L${s.level + 1}`;
  document.getElementById('hero-xp-bar').style.width = `${(xpInLevel / 500) * 100}%`;

  document.getElementById('kpi-performance').textContent = `${s.performance}%`;
  const deltaEl = document.getElementById('kpi-performance-delta');
  deltaEl.textContent = s.delta;
  deltaEl.className = s.delta.startsWith('+')
    ? 'text-xs font-bold text-emeraldBrand bg-emeraldBrand/10 px-2 py-0.5 rounded-full'
    : 'text-xs font-bold text-crimsonBrand bg-crimsonBrand/10 px-2 py-0.5 rounded-full';
  document.getElementById('kpi-performance-bar').style.width = `${s.performance}%`;
  document.getElementById('kpi-gpa-label').innerHTML = `Projected GPA: <strong class="text-navy">${s.gpa}</strong>`;

  document.getElementById('kpi-attendance').textContent = `${s.attendance}%`;
  document.getElementById('kpi-attendance-bar').style.width = `${s.attendance}%`;
  document.getElementById('kpi-att-floor').textContent = `${SYSTEM_CONFIG.minAttendance}%`;
  const attTag = document.getElementById('kpi-attendance-tag');
  if (s.attendance >= SYSTEM_CONFIG.minAttendance + 10) {
    attTag.textContent = 'Healthy';
    attTag.className = 'text-xs font-bold text-emeraldBrand bg-emeraldBrand/10 px-2 py-0.5 rounded-full';
  } else if (s.attendance >= SYSTEM_CONFIG.minAttendance) {
    attTag.textContent = 'Borderline';
    attTag.className = 'text-xs font-bold text-amberBrand bg-amberBrand/10 px-2 py-0.5 rounded-full';
  } else {
    attTag.textContent = 'Critical';
    attTag.className = 'text-xs font-bold text-crimsonBrand bg-crimsonBrand/10 px-2 py-0.5 rounded-full';
  }

  document.getElementById('kpi-assignments').textContent = `${s.assignments}%`;
  document.getElementById('kpi-assignments-count').textContent = s.assignmentsCount;
  document.getElementById('kpi-assignments-bar').style.width = `${s.assignments}%`;
  document.getElementById('kpi-assignments-due').textContent = s.assignmentsDue;

  const riskCard = document.getElementById('risk-card');
  const riskBadge = document.getElementById('kpi-risk-badge');
  const riskIconBox = document.getElementById('risk-icon-box');
  const riskStyles = {
    Low: { border: 'border-l-[#159A6C]', badge: 'bg-emeraldBrand/15 text-emeraldBrand', icon: 'bg-emeraldBrand/10 text-emeraldBrand', lucide: 'shield-check' },
    Medium: { border: 'border-l-[#E5A000]', badge: 'bg-amberBrand/15 text-amberBrand', icon: 'bg-amberBrand/10 text-amberBrand', lucide: 'alert-triangle' },
    High: { border: 'border-l-[#E5484D]', badge: 'bg-crimsonBrand/15 text-crimsonBrand', icon: 'bg-crimsonBrand/10 text-crimsonBrand', lucide: 'shield-alert' }
  }[model.level];

  riskCard.className = `card-modern p-5 border-l-4 ${riskStyles.border}`;
  riskBadge.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-extrabold ${riskStyles.badge}`;
  riskBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-current"></span> ${model.level} Risk`;
  riskIconBox.className = `w-11 h-11 rounded-xl flex items-center justify-center ${riskStyles.icon}`;
  riskIconBox.innerHTML = `<i data-lucide="${riskStyles.lucide}" class="w-5 h-5"></i>`;
  document.getElementById('kpi-risk-prob').innerHTML = `AI Failure / Dropout Risk Score: <span class="font-extrabold">${model.riskProb}%</span>`;
  document.getElementById('kpi-risk-driver').textContent = s.insights[0].title;

  document.getElementById('challenge-title').textContent = s.challengeTitle;
  document.getElementById('challenge-desc').textContent = s.challengeDesc;
  const btn = document.getElementById('complete-challenge-btn');
  if (s.challengeDone) {
    document.getElementById('challenge-status-pill').textContent = 'Completed Today ✓';
    document.getElementById('challenge-status-pill').className = 'text-xs font-bold text-emeraldBrand bg-emeraldBrand/10 px-2.5 py-1 rounded-full';
    document.getElementById('challenge-progress-text').textContent = '2 / 2 Tasks';
    document.getElementById('challenge-progress-bar').style.width = '100%';
    btn.textContent = 'Completed';
    btn.disabled = true;
    btn.className = 'shrink-0 px-4 py-2 rounded-xl bg-emeraldBrand/15 text-emeraldBrand text-xs font-bold cursor-default';
  } else {
    document.getElementById('challenge-status-pill').textContent = 'In Progress • +75 XP';
    document.getElementById('challenge-status-pill').className = 'text-xs font-bold text-amberBrand bg-amberBrand/10 px-2.5 py-1 rounded-full';
    document.getElementById('challenge-progress-text').textContent = '1 / 2 Tasks';
    document.getElementById('challenge-progress-bar').style.width = '50%';
    btn.textContent = 'Claim +75 XP';
    btn.disabled = false;
    btn.className = 'shrink-0 px-4 py-2 rounded-xl bg-primary hover:bg-[#12558B] text-white text-xs font-bold shadow-sm transition cursor-pointer';
  }

  const unlockedCount = s.badges.filter(b => b.unlocked).length;
  document.getElementById('badge-count-pill').textContent = `${unlockedCount} / ${s.badges.length} Unlocked`;
  document.getElementById('badges-container').innerHTML = s.badges.map(b => `
    <div class="flex items-center gap-2.5 p-2.5 rounded-xl border ${b.unlocked ? 'border-slate-200 bg-white' : 'border-dashed border-slate-200 bg-slate-50/70 opacity-60'}">
      <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${b.color}"><i data-lucide="${b.icon}" class="w-4 h-4"></i></div>
      <div class="min-w-0">
        <p class="text-xs font-bold text-navy truncate">${b.name}</p>
        <p class="text-[10px] font-semibold ${b.unlocked ? 'text-emeraldBrand' : 'text-slate-400'}">${b.unlocked ? 'Earned' : 'Locked'}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('ai-insights-list').innerHTML = s.insights.map(ins => {
    const map = {
      success: 'bg-emeraldBrand/10 text-emeraldBrand border-emeraldBrand/20',
      warning: 'bg-amberBrand/10 text-amberBrand border-amberBrand/20',
      danger: 'bg-crimsonBrand/10 text-crimsonBrand border-crimsonBrand/20',
      info: 'bg-primary/10 text-primary border-primary/20'
    }[ins.type];
    return `<div class="p-3 rounded-xl border ${map}"><p class="text-xs font-extrabold">${ins.title}</p><p class="text-[11px] text-navy/80 mt-0.5">${ins.desc}</p></div>`;
  }).join('');

  document.getElementById('weekly-hours-pill').textContent = `${s.studyHours} hrs this week`;

  document.getElementById('habits-weaknesses').innerHTML = s.weaknesses.map(w => `
    <div class="p-4 rounded-xl bg-crimsonBrand/5 border border-crimsonBrand/20">
      <div class="flex items-center justify-between mb-1">
        <span class="text-sm font-extrabold text-navy">${w.topic}</span>
        <span class="text-xs font-extrabold text-crimsonBrand bg-white px-2.5 py-0.5 rounded-full border border-crimsonBrand/20">${w.score}</span>
      </div>
      <p class="text-xs text-slate-600"><strong>AI Tip:</strong> ${w.tip}</p>
    </div>
  `).join('');

  document.getElementById('habits-checklist').innerHTML = s.habitTasks.map((t, idx) => `
    <label class="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-primary/40 bg-white cursor-pointer transition">
      <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleHabitTask(${idx})" class="w-4 h-4 accent-[#1769AA] rounded cursor-pointer" />
      <span class="text-xs font-semibold ${t.done ? 'line-through text-slate-400' : 'text-navy'}">${t.text}</span>
      <span class="ml-auto text-[11px] font-bold ${t.done ? 'text-emeraldBrand' : 'text-slate-400'}">${t.done ? '+30 XP' : 'Pending'}</span>
    </label>
  `).join('');

  document.getElementById('careers-grid').innerHTML = s.careers.map(c => `
    <div class="card-modern p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-extrabold text-emeraldBrand bg-emeraldBrand/10 px-3 py-1 rounded-full">${c.match}% AI Fit</span>
          <span class="text-xs font-bold text-slate-500">${c.salary}</span>
        </div>
        <h3 class="text-lg font-extrabold text-navy">${c.title}</h3>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${c.skills.map(sk => `<span class="text-[11px] font-semibold bg-surface text-navy px-2.5 py-1 rounded-lg border border-slate-200">${sk}</span>`).join('')}
        </div>
        <div class="mt-4">
          <div class="flex justify-between text-[11px] font-bold text-slate-500 mb-1"><span>Readiness Score</span><span>${c.match}%</span></div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-[#1769AA] to-[#159A6C] rounded-full" style="width: ${c.match}%"></div></div>
        </div>
      </div>
      <div class="mt-5 pt-4 border-t border-slate-100">
        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Next Recommended Step</p>
        <p class="text-xs font-semibold text-navy mt-1">${c.gap}</p>
      </div>
    </div>
  `).join('');

  renderStudentCharts(s);
  resetSimulator();
  lucide.createIcons();
}

function completeDailyChallenge() {
  const s = STUDENTS[currentStudentId];
  if (s.challengeDone) return;
  s.challengeDone = true;
  s.xp += 75;
  s.streak += 1;
  if (s.xp % 500 < 75) s.level += 1;
  renderAllStudentViews();
  showToast('Daily Challenge Complete!', '+75 XP awarded & streak extended!', 'success');
}

function toggleHabitTask(idx) {
  const s = STUDENTS[currentStudentId];
  s.habitTasks[idx].done = !s.habitTasks[idx].done;
  if (s.habitTasks[idx].done) { s.xp += 30; showToast('Study Habit Completed', '+30 XP added.', 'success'); }
  else { s.xp = Math.max(0, s.xp - 30); }
  renderAllStudentViews();
}

function resetSimulator() {
  const s = STUDENTS[currentStudentId];
  document.getElementById('sim-att').value = s.attendance;
  document.getElementById('sim-ass').value = s.assignments;
  document.getElementById('sim-hrs').value = Math.round(s.studyHours);
  document.getElementById('sim-quiz').value = s.quizAvg;
  document.getElementById('sim-lms').value = s.lmsScore;
  runPredictor();
}

async function runPredictor() {
  const att = Number(document.getElementById('sim-att').value);
  const ass = Number(document.getElementById('sim-ass').value);
  const hrs = Number(document.getElementById('sim-hrs').value);
  const quiz = Number(document.getElementById('sim-quiz').value);
  const lms = Number(document.getElementById('sim-lms').value);

  document.getElementById('sim-att-val').textContent = `${att}%`;
  document.getElementById('sim-ass-val').textContent = `${ass}%`;
  document.getElementById('sim-hrs-val').textContent = `${hrs} hrs/wk`;
  document.getElementById('sim-quiz-val').textContent = `${quiz}%`;
  document.getElementById('sim-lms-val').textContent = `${lms} / 100`;

  let res = computeRiskModelLocal(att, ass, hrs, quiz, lms);

  if (backendOnline) {
    try {
      const apiRes = await fetch(`${API_BASE}/api/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attendance: att, assignments: ass, study_hours: hrs, quiz_avg: quiz, lms_score: lms,
          high_threshold: SYSTEM_CONFIG.highRiskThreshold, med_threshold: SYSTEM_CONFIG.medRiskThreshold
        })
      });
      if (apiRes.ok) {
        const data = await apiRes.json();
        res = {
          predictedScore: data.predicted_score,
          riskProb: data.risk_probability,
          successProb: data.success_probability,
          level: data.risk_level
        };
      }
    } catch { /* fallback seamlessly to local ML */ }
  }

  document.getElementById('sim-pred-score').textContent = `${res.predictedScore}%`;
  document.getElementById('sim-success-prob').textContent = `${res.successProb}%`;
  document.getElementById('sim-success-bar').style.width = `${res.successProb}%`;

  const pill = document.getElementById('sim-risk-pill');
  const bar = document.getElementById('sim-success-bar');
  if (res.level === 'Low') {
    pill.className = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-extrabold bg-[#159A6C] text-white';
    bar.className = 'h-full bg-[#159A6C] rounded-full transition-all duration-300';
  } else if (res.level === 'Medium') {
    pill.className = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-extrabold bg-[#E5A000] text-navy';
    bar.className = 'h-full bg-[#E5A000] rounded-full transition-all duration-300';
  } else {
    pill.className = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-extrabold bg-[#E5484D] text-white';
    bar.className = 'h-full bg-[#E5484D] rounded-full transition-all duration-300';
  }
  pill.textContent = `${res.level} Risk (${res.riskProb}%)`;

  const factors = [
    { label: 'Attendance Consistency', val: att - SYSTEM_CONFIG.minAttendance, unit: '%' },
    { label: 'Assignment Completion', val: ass - 75, unit: '%' },
    { label: 'Weekly Study Velocity', val: hrs - 14, unit: 'h' },
    { label: 'Assessment Mastery', val: quiz - 72, unit: '%' }
  ];

  document.getElementById('sim-drivers').innerHTML = factors.map(f => {
    const pos = f.val >= 0;
    const width = Math.min(100, Math.abs(f.val) * 3.5);
    return `
      <div>
        <div class="flex justify-between font-bold mb-1">
          <span class="text-navy">${f.label}</span>
          <span class="${pos ? 'text-emeraldBrand' : 'text-crimsonBrand'}">${pos ? '+' : ''}${f.val}${f.unit} vs Benchmark</span>
        </div>
        <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full ${pos ? 'bg-emeraldBrand' : 'bg-crimsonBrand'}" style="width: ${Math.max(10, width)}%"></div></div>
      </div>
    `;
  }).join('');
}

function renderStudentCharts(s) {
  if (document.getElementById('app-shell').classList.contains('hidden')) return;
  Chart.defaults.font.family = '"Plus Jakarta Sans", sans-serif';
  Chart.defaults.color = '#64748B';

  if (charts.trend) charts.trend.destroy();
  if (charts.subject) charts.subject.destroy();
  if (charts.activity) charts.activity.destroy();

  charts.trend = new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: ['Wk 1', 'Wk 3', 'Wk 5', 'Wk 7', 'Wk 9', 'Now', 'Finals (Est)', 'Target'],
      datasets: [
        { label: 'Actual (%)', data: s.trendActual, borderColor: '#1769AA', backgroundColor: 'rgba(23, 105, 170, 0.12)', fill: true, tension: 0.35, borderWidth: 3 },
        { label: 'AI Forecast (%)', data: s.trendForecast, borderColor: '#159A6C', borderDash: [6, 5], tension: 0.35, borderWidth: 3 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 40, max: 100 }, x: { grid: { display: false } } } }
  });

  charts.subject = new Chart(document.getElementById('subjectChart'), {
    type: 'bar',
    data: {
      labels: s.subjects.map(sub => sub.name),
      datasets: [{
        data: s.subjects.map(sub => sub.score),
        backgroundColor: s.subjects.map(sub => sub.score >= 80 ? '#159A6C' : sub.score >= 70 ? '#1769AA' : sub.score >= 60 ? '#E5A000' : '#E5484D'),
        borderRadius: 8, barThickness: 20
      }]
    },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { min: 0, max: 100 }, y: { grid: { display: false } } } }
  });

  charts.activity = new Chart(document.getElementById('activityChart'), {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: s.weeklyActivity, backgroundColor: '#1769AA', borderRadius: 8, barPercentage: 0.55 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 5 }, x: { grid: { display: false } } } }
  });
}

function renderTeacherCharts() {
  if (charts.teacherDonut) charts.teacherDonut.destroy();
  charts.teacherDonut = new Chart(document.getElementById('teacherDonutChart'), {
    type: 'doughnut',
    data: {
      labels: ['Low Risk (78)', 'Medium Risk (28)', 'High Risk (14)'],
      datasets: [{ data: [78, 28, 14], backgroundColor: ['#159A6C', '#E5A000', '#E5484D'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom' } } }
  });
}

function renderTeacherTable() {
  const search = document.getElementById('teacher-search').value.toLowerCase();
  const filter = document.getElementById('teacher-filter').value;
  const enriched = TEACHER_ROSTER.map(r => ({ ...r, risk: classifyRisk(r.riskProb) }));
  const filtered = enriched.filter(r => (r.name.toLowerCase().includes(search) || r.id.toLowerCase().includes(search)) && (filter === 'ALL' || r.risk === filter));

  document.getElementById('teacher-table-body').innerHTML = filtered.map(r => {
    const badgeClass = { High: 'bg-crimsonBrand/10 text-crimsonBrand', Medium: 'bg-amberBrand/10 text-amberBrand', Low: 'bg-emeraldBrand/10 text-emeraldBrand' }[r.risk];
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 pr-3"><p class="font-bold text-navy">${r.name}</p><p class="text-[11px] text-slate-400">${r.id}</p></td>
        <td class="py-3 px-3 font-semibold ${r.attendance < SYSTEM_CONFIG.minAttendance ? 'text-crimsonBrand' : 'text-navy'}">${r.attendance}%</td>
        <td class="py-3 px-3 font-semibold text-navy">${r.avg}%</td>
        <td class="py-3 px-3"><span class="px-2.5 py-1 rounded-full font-bold text-[11px] ${badgeClass}">${r.risk} (${r.riskProb}%)</span></td>
        <td class="py-3 px-3 text-slate-600">${r.signal}</td>
        <td class="py-3 pl-3 text-right"><button onclick="openInterventionModal('${r.name}')" class="px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-white font-bold transition cursor-pointer">Intervene</button></td>
      </tr>
    `;
  }).join('');
}

function openInterventionModal(name) {
  document.getElementById('modal-student-name').textContent = name;
  document.getElementById('intervention-modal').classList.remove('hidden');
  document.getElementById('intervention-modal').classList.add('flex');
}
function closeInterventionModal() {
  document.getElementById('intervention-modal').classList.add('hidden');
  document.getElementById('intervention-modal').classList.remove('flex');
}
function submitIntervention() {
  const name = document.getElementById('modal-student-name').textContent;
  closeInterventionModal();
  showToast('Intervention Scheduled', `Support plan sent to ${name}.`, 'success');
}

function renderAdminPortal() {
  document.getElementById('admin-total-users').textContent = totalCampusUsers.toLocaleString();
  document.getElementById('cfg-high').value = SYSTEM_CONFIG.highRiskThreshold;
  document.getElementById('cfg-med').value = SYSTEM_CONFIG.medRiskThreshold;
  document.getElementById('cfg-att').value = SYSTEM_CONFIG.minAttendance;
  previewAdminThresholds();
  renderAdminDeptChart();
  renderAdminUsers();
  renderAdminAuditLogs();
  lucide.createIcons();
}

function renderAdminDeptChart() {
  if (charts.adminDept) charts.adminDept.destroy();
  charts.adminDept = new Chart(document.getElementById('adminDeptChart'), {
    type: 'bar',
    data: {
      labels: ['Computer Science', 'AI & Data Sci', 'Electronics', 'Mechanical', 'Biotech'],
      datasets: [
        { label: 'Avg Performance (%)', data: [81, 84, 75, 71, 78], backgroundColor: '#1769AA', borderRadius: 6 },
        { label: 'High-Risk Students (%)', data: [11, 8, 16, 21, 13], backgroundColor: '#E5484D', borderRadius: 6 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 }, x: { grid: { display: false } } } }
  });
}

function previewAdminThresholds() {
  document.getElementById('cfg-high-val').textContent = `≥ ${document.getElementById('cfg-high').value}%`;
  document.getElementById('cfg-med-val').textContent = `≥ ${document.getElementById('cfg-med').value}%`;
  document.getElementById('cfg-att-val').textContent = `${document.getElementById('cfg-att').value}%`;
}

function applyAdminPolicy() {
  SYSTEM_CONFIG.highRiskThreshold = Number(document.getElementById('cfg-high').value);
  SYSTEM_CONFIG.medRiskThreshold = Number(document.getElementById('cfg-med').value);
  SYSTEM_CONFIG.minAttendance = Number(document.getElementById('cfg-att').value);
  ADMIN_AUDIT_LOGS.unshift({ time: 'Just now', title: 'Risk Policy Updated', desc: `High ≥ ${SYSTEM_CONFIG.highRiskThreshold}%, Att Floor ${SYSTEM_CONFIG.minAttendance}%.`, badge: 'Policy', color: 'bg-primary/10 text-primary' });
  renderAllStudentViews();
  renderAdminAuditLogs();
  showToast('Policy Applied Globally', 'Risk thresholds updated across Student & Teacher portals.', 'success');
}

function retrainModel() {
  const btn = document.getElementById('retrain-btn');
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin text-primary"></i><span>Training...</span>';
  lucide.createIcons();
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="refresh-cw" class="w-4 h-4 text-primary"></i><span>Retrain ML Pipeline</span>';
    document.getElementById('admin-last-trained').innerHTML = 'F1-Score: 0.89 • Trained Just Now';
    ADMIN_AUDIT_LOGS.unshift({ time: 'Just now', title: 'ML Pipeline Retrained', desc: 'Updated model weights with latest semester assessments.', badge: 'MLOps', color: 'bg-emeraldBrand/10 text-emeraldBrand' });
    renderAdminAuditLogs();
    lucide.createIcons();
    showToast('ML Pipeline Retrained', 'New model deployed (AUC: 0.91, F1: 0.89).', 'success');
  }, 1100);
}

function renderAdminUsers() {
  const search = document.getElementById('admin-user-search').value.toLowerCase();
  const role = document.getElementById('admin-role-filter').value;
  const filtered = ADMIN_USERS.filter(u => (u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search)) && (role === 'ALL' || u.role === role));

  document.getElementById('admin-users-tbody').innerHTML = filtered.map(u => {
    const idx = ADMIN_USERS.indexOf(u);
    const roleStyle = { Admin: 'bg-navy text-white', Faculty: 'bg-primary/10 text-primary', Student: 'bg-emeraldBrand/10 text-emeraldBrand' }[u.role];
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 pr-3"><p class="font-bold text-navy">${u.name}</p><p class="text-[11px] text-slate-400">${u.email}</p></td>
        <td class="py-3 px-3"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${roleStyle}">${u.role}</span></td>
        <td class="py-3 px-3 text-slate-600 font-medium">${u.dept}</td>
        <td class="py-3 px-3"><span class="inline-flex items-center gap-1.5 font-bold text-[11px] ${u.active ? 'text-emeraldBrand' : 'text-slate-400'}"><span class="w-1.5 h-1.5 rounded-full ${u.active ? 'bg-emeraldBrand' : 'bg-slate-400'}"></span>${u.active ? 'Active' : 'Suspended'}</span></td>
        <td class="py-3 pl-3 text-right"><button onclick="toggleUserStatus(${idx})" class="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-navy font-semibold cursor-pointer">${u.active ? 'Suspend' : 'Activate'}</button></td>
      </tr>
    `;
  }).join('');
}

function toggleUserStatus(idx) {
  ADMIN_USERS[idx].active = !ADMIN_USERS[idx].active;
  renderAdminUsers();
  showToast('Access Updated', `${ADMIN_USERS[idx].name} is now ${ADMIN_USERS[idx].active ? 'Active' : 'Suspended'}.`, 'info');
}

function renderAdminAuditLogs() {
  document.getElementById('admin-audit-logs').innerHTML = ADMIN_AUDIT_LOGS.slice(0, 5).map(log => `
    <div class="p-3 rounded-xl bg-surface border border-slate-100">
      <div class="flex items-center justify-between mb-1"><span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${log.color}">${log.badge}</span><span class="text-[10px] font-semibold text-slate-400">${log.time}</span></div>
      <p class="font-bold text-navy">${log.title}</p><p class="text-[11px] text-slate-500 mt-0.5">${log.desc}</p>
    </div>
  `).join('');
}

function openAddUserModal() {
  document.getElementById('add-user-modal').classList.remove('hidden');
  document.getElementById('add-user-modal').classList.add('flex');
}
function closeAddUserModal() {
  document.getElementById('add-user-modal').classList.add('hidden');
  document.getElementById('add-user-modal').classList.remove('flex');
}
function submitNewUser() {
  const name = document.getElementById('new-user-name').value.trim();
  const email = document.getElementById('new-user-email').value.trim();
  const role = document.getElementById('new-user-role').value;
  const dept = document.getElementById('new-user-dept').value;
  if (!name || !email) { showToast('Missing Details', 'Enter name and email.', 'info'); return; }

  ADMIN_USERS.unshift({ name, email, role, dept, active: true });
  totalCampusUsers += 1;
  ADMIN_AUDIT_LOGS.unshift({ time: 'Just now', title: 'User Provisioned', desc: `Added ${name} (${role} • ${dept}).`, badge: 'IAM', color: 'bg-primary/10 text-primary' });
  document.getElementById('new-user-name').value = '';
  document.getElementById('new-user-email').value = '';
  closeAddUserModal();
  renderAdminPortal();
  showToast('User Added', `${name} provisioned as ${role}.`, 'success');
}

let toastTimeout;
function showToast(title, msg, type = 'success') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-icon').innerHTML = type === 'success'
    ? '<i data-lucide="check-circle-2" class="w-5 h-5 text-[#159A6C]"></i>'
    : '<i data-lucide="info" class="w-5 h-5 text-sky-400"></i>';
  lucide.createIcons();
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.classList.add('hidden'); toast.classList.remove('flex'); }, 3500);
}

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  checkBackend();
});