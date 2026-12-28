/**
 * GovBridge — Interactive Outcome-Based Public Innovation & Startup Procurement
 * Strictly role-isolated portals for Government, Startup, and Evaluator.
 */

const STORAGE_KEY = 'govbridge_static_v4';

const ROLE_META = {
  Government: {
    label: 'Government Portal',
    short: 'Government',
    accent: 'indigo',
    bgClass: 'bg-indigo-600 hover:bg-indigo-700',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    loadingTitle: 'Initializing Government Command Portal',
    loadingSub: 'Loading challenge publisher, eligibility desk, pilot tracker, and procurement console...',
    defaultRoute: 'gov-portal',
    demoEmail: 'gov@govbridge.in',
    demoPass: 'demo123'
  },
  Startup: {
    label: 'Startup Portal',
    short: 'Startup',
    accent: 'emerald',
    bgClass: 'bg-emerald-600 hover:bg-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    loadingTitle: 'Entering Startup Innovation Hub',
    loadingSub: 'Loading open challenges, proposal builder, read-only results, and pilot status...',
    defaultRoute: 'startup-portal',
    demoEmail: 'startup@govbridge.in',
    demoPass: 'demo123'
  },
  Evaluator: {
    label: 'Evaluator Portal',
    short: 'Evaluator',
    accent: 'amber',
    bgClass: 'bg-amber-600 hover:bg-amber-700',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    loadingTitle: 'Opening Evaluator Jury Console',
    loadingSub: 'Loading weighted 100-point rubrics, conflict-of-interest checks, and proposal queue...',
    defaultRoute: 'eval-portal',
    demoEmail: 'evaluator@govbridge.in',
    demoPass: 'demo123'
  }
};

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Department Posts Problem',
    actor: 'Government Department',
    role: 'Government',
    color: 'bg-indigo-600 text-white',
    ring: 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40',
    desc: 'Municipalities or public hospitals publish an operational problem with budget and 60-day pilot duration—no rigid product specs required.',
    example: 'Example: "Smart Water Leakage Detection" (₹10–15 Lakh, Ward 114)'
  },
  {
    num: '02',
    title: 'Startup Submits Pilot Plan',
    actor: 'DPIIT-Recognized Startup',
    role: 'Startup',
    color: 'bg-emerald-600 text-white',
    ring: 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40',
    desc: 'Startups apply directly with their DPIIT ID, technical solution, hardware/software modules, and pilot plan—bypassing 3-year turnover barriers.',
    example: 'Example: AquaTech Innovations submits 40-node acoustic LoRaWAN pilot plan'
  },
  {
    num: '03',
    title: 'Expert Jury Evaluates',
    actor: 'Technical Evaluator',
    role: 'Evaluator',
    color: 'bg-amber-600 text-white',
    ring: 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40',
    desc: 'Independent experts declare Conflict of Interest and score every proposal transparently on a 100-point weighted rubric.',
    example: 'Example: Innovation (23/25) + Feasibility (22/25) + Cost (17/20) = 88/100'
  },
  {
    num: '04',
    title: 'Tracked Pilot & Procurement',
    actor: 'Government & Startup',
    role: 'Government',
    color: 'bg-sky-600 text-white',
    ring: 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40',
    desc: 'Shortlisted startups execute time-boxed ward pilots with live milestone tracking before moving into compliant public procurement.',
    example: 'Example: 4 milestones tracked live -> Independent Validation Sign-off'
  }
];

const DEFAULT_STATE = {
  theme: 'light',
  route: 'home',
  loginRoleTab: 'Government',
  govTab: 'overview',
  startupTab: 'overview',
  evalTab: 'overview',
  currentUser: null,
  pendingUser: null,
  selectedChallengeFilter: 'All',
  challengeSearch: '',
  activePipelineStep: 0,
  compareMode: 'govbridge', // legacy | govbridge
  selectedScoringAppId: 'APP-202',
  evaluatorCoiDeclared: true,

  notifications: [
    { id: 'N-1', text: 'AquaTech Innovations completed Milestone 2 (40 Acoustic Nodes Installed)', time: '10m ago', unread: true },
    { id: 'N-2', text: 'JalSense Analytics submitted a proposal for Smart Water Leakage Detection', time: '1h ago', unread: true },
    { id: 'N-3', text: 'New challenge published: Hospital Equipment Predictive Monitoring', time: '3h ago', unread: false }
  ],

  users: [
    {
      id: 'U-GOV-1',
      name: 'Rajeshwar Kulkarni',
      email: 'gov@govbridge.in',
      password: 'demo123',
      role: 'Government',
      org: 'Bengaluru Municipal Corporation',
      detail: 'Joint Commissioner (Smart Infrastructure)'
    },
    {
      id: 'U-STP-1',
      name: 'Ananya Rao',
      email: 'startup@govbridge.in',
      password: 'demo123',
      role: 'Startup',
      org: 'AquaTech Innovations',
      detail: 'DIPP48210'
    },
    {
      id: 'U-EVL-1',
      name: 'Dr. Vikram Menon',
      email: 'evaluator@govbridge.in',
      password: 'demo123',
      role: 'Evaluator',
      org: 'Urban Systems Advisory Panel',
      detail: 'Principal Technical Evaluator'
    }
  ],

  challenges: [
    {
      id: 'CH-101',
      title: 'Smart Water Leakage Detection',
      department: 'Bengaluru Municipal Corporation',
      category: 'Water',
      location: 'Ward 114 - Indiranagar',
      budget: '₹10–15 Lakh',
      deadline: '15 Jan 2027',
      pilotDuration: '60 Days',
      status: 'Active',
      problem: 'Hidden underground pipe leaks waste up to 32% of treated municipal water supply and cause road subsidence.',
      outcome: 'Sub-meter accurate real-time detection of acoustic and pressure anomalies across distribution pipelines.',
      technical: 'AI and IoT acoustic/pressure sensors with edge telemetry and live GIS municipal command dashboard.',
      eligibility: 'DPIIT-recognized startups or MSMEs with a working TRL 5+ prototype (no 3-year turnover barrier).'
    },
    {
      id: 'CH-102',
      title: 'AI Traffic Signal Optimization',
      department: 'Directorate of Urban Land Transport',
      category: 'Mobility',
      location: 'Outer Ring Road Corridor',
      budget: '₹20–25 Lakh',
      deadline: '10 Feb 2027',
      pilotDuration: '90 Days',
      status: 'Active',
      problem: 'Fixed-timer traffic signals fail to adapt to dynamic peak-hour congestion and delay emergency vehicles.',
      outcome: '25% reduction in average intersection wait times and automated green-corridor preemption for ambulances.',
      technical: 'Edge-AI camera analytics integrated with adaptive signal controllers and low-latency V2X alerts.',
      eligibility: 'AI/Mobility startups with validated computer-vision traffic models.'
    },
    {
      id: 'CH-103',
      title: 'Hospital Equipment Predictive Monitoring',
      department: 'Public Health Directorate',
      category: 'Healthcare',
      location: 'District General Hospitals',
      budget: '₹15–18 Lakh',
      deadline: '20 Feb 2027',
      pilotDuration: '60 Days',
      status: 'Active',
      problem: 'Unplanned downtime of ventilators, dialysis units, and cold-chain refrigerators impacts critical patient care.',
      outcome: 'Predictive maintenance alerts 48 hours before failure and real-time asset utilization tracking.',
      technical: 'Non-invasive current/vibration IoT clamp sensors, BLE asset tags, and biomedical alert dashboard.',
      eligibility: 'HealthTech or Industrial IoT startups compliant with medical device safety norms.'
    },
    {
      id: 'CH-104',
      title: 'Smart Waste Bin Telemetry & Routing',
      department: 'Solid Waste Management Cell',
      category: 'Sanitation',
      location: 'East Municipal Zone',
      budget: '₹10–12 Lakh',
      deadline: '28 Jan 2027',
      pilotDuration: '45 Days',
      status: 'Active',
      problem: 'Overflowing transfer bins and static compactor truck routes lead to blackspots and high fuel burn.',
      outcome: 'Automated bin fill-level telemetry, AI route optimization, and segregated waste auditing.',
      technical: 'Ultrasonic/LiDAR bin sensors, computer vision waste classifier, and fleet dispatch API.',
      eligibility: 'Registered startups with hardware-software IoT deployment experience.'
    }
  ],

  applications: [
    {
      id: 'APP-201',
      challengeId: 'CH-101',
      challengeTitle: 'Smart Water Leakage Detection',
      startupName: 'AquaTech Innovations',
      founder: 'Ananya Rao',
      dpiit: 'DIPP48210',
      costEstimate: '₹12 Lakh',
      pilotPlan: '60 days in Ward 114 (Indiranagar) deploying 40 acoustic LoRaWAN nodes.',
      solution: 'AI-powered piezo-acoustic hydrophone pods that detect sub-surface leaks within 4 hours at 91% accuracy.',
      techDetails: 'IP68 acoustic nodes + LoRaWAN solar gateway + CNN spectral anomaly classifier.',
      eligibilityStatus: 'Verified',
      stage: 'Pilot Active',
      evaluated: true,
      recommendation: 'Recommend for Pilot',
      scores: { innovation: 23, feasibility: 22, cost: 17, scalability: 13, team: 13, total: 88 },
      evalFeedback: 'Strong field-ready hardware with low unit cost and clear municipal deployment plan.'
    },
    {
      id: 'APP-202',
      challengeId: 'CH-101',
      challengeTitle: 'Smart Water Leakage Detection',
      startupName: 'JalSense Analytics',
      founder: 'Karthik Subramanian',
      dpiit: 'DIPP51904',
      costEstimate: '₹14 Lakh',
      pilotPlan: '60 days pressure-transient monitoring across 12 km of main trunk lines.',
      solution: 'Edge-ML pressure wave analytics integrated with existing municipal SCADA valves.',
      techDetails: 'High-frequency pressure transducers + edge anomaly detection.',
      eligibilityStatus: 'Verified',
      stage: 'Under Evaluation',
      evaluated: false,
      recommendation: '',
      scores: null,
      evalFeedback: ''
    },
    {
      id: 'APP-203',
      challengeId: 'CH-103',
      challengeTitle: 'Hospital Equipment Predictive Monitoring',
      startupName: 'PulseGrid MedTech',
      founder: 'Meera Nair',
      dpiit: 'DIPP60231',
      costEstimate: '₹16 Lakh',
      pilotPlan: '60 days across 2 district hospitals covering 80 ICU & cold-chain assets.',
      solution: 'Clamp-on current & vibration IoT sensors requiring zero modification to certified medical devices.',
      techDetails: 'Non-invasive CT clamps + BLE mesh + predictive failure ML model.',
      eligibilityStatus: 'Pending',
      stage: 'Under Evaluation',
      evaluated: false,
      recommendation: '',
      scores: null,
      evalFeedback: ''
    }
  ],

  pilots: [
    {
      id: 'PL-01',
      challengeTitle: 'Smart Water Leakage Detection',
      department: 'Bengaluru Municipal Corporation',
      startupName: 'AquaTech Innovations',
      duration: '60 Days',
      budget: '₹12 Lakh',
      validated: false,
      procurementStatus: 'Pilot In Progress',
      milestones: [
        { title: 'Ward Survey & Pipeline Mapping', done: true },
        { title: '40 Acoustic Nodes Installed', done: true },
        { title: 'Mid-Pilot Leak Detection Audit', done: false },
        { title: 'Final Independent Validation Sign-off', done: false }
      ]
    }
  ],

  documents: [
    { id: 'DOC-1', name: 'DPIIT Startup Recognition Certificate', code: 'DIPP48210', status: 'Verified' },
    { id: 'DOC-2', name: 'Certificate of Incorporation', code: 'U72900KA2023PTC', status: 'Verified' },
    { id: 'DOC-3', name: 'Ward 114 Pilot Technical Proposal', code: 'v2.4 PDF', status: 'Submitted' }
  ]
};

let state = loadState();
let loadingTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = { ...structuredClone(DEFAULT_STATE), ...parsed };
    if (!Array.isArray(merged.users) || merged.users.length === 0) {
      merged.users = structuredClone(DEFAULT_STATE.users);
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_STATE);
  applyTheme();
  render();
  showToast('Demo data reset to fresh state!', 'info');
}

function addNotification(text) {
  state.notifications.unshift({
    id: `N-${Date.now()}`,
    text,
    time: 'Just now',
    unread: true
  });
  if (state.notifications.length > 10) state.notifications.pop();
}

function applyTheme() {
  if (state.theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
  render();
}

function triggerConfetti() {
  const colors = ['#4f46e5', '#10b981', '#f59e0b', '#0ea5e9', '#ec4899'];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = `${20 + Math.random() * 60}vw`;
    el.style.top = `${15 + Math.random() * 20}vh`;
    el.style.backgroundColor = colors[i % colors.length];
    el.style.animationDelay = `${Math.random() * 0.25}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const colors = {
    success: 'bg-emerald-600 text-white',
    info: 'bg-indigo-600 text-white',
    warning: 'bg-amber-600 text-white',
    error: 'bg-rose-600 text-white'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center justify-between gap-3 animate-pop ${colors[type] || colors.info}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  const box = document.getElementById('modal-box');
  box.innerHTML = html;
  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
}

function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  backdrop.classList.add('hidden');
  backdrop.classList.remove('flex');
}

document.getElementById('modal-backdrop').addEventListener('click', (e) => {
  if (e.target.id === 'modal-backdrop') closeModal();
});

// ============================================================================
// NAVIGATION, AUTH & ROLE-SPECIFIC LOADING
// ============================================================================
function navigate(route, opts = {}) {
  if (opts.loginRoleTab) state.loginRoleTab = opts.loginRoleTab;
  if (opts.govTab) state.govTab = opts.govTab;
  if (opts.startupTab) state.startupTab = opts.startupTab;
  if (opts.evalTab) state.evalTab = opts.evalTab;

  if (route === 'gov-portal' && state.currentUser?.role !== 'Government') {
    state.loginRoleTab = 'Government';
    route = 'login';
  }
  if (route === 'startup-portal' && state.currentUser?.role !== 'Startup') {
    state.loginRoleTab = 'Startup';
    route = 'login';
  }
  if (route === 'eval-portal' && state.currentUser?.role !== 'Evaluator') {
    state.loginRoleTab = 'Evaluator';
    route = 'login';
  }

  state.route = route;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startRoleLoginTransition(user) {
  if (loadingTimer) clearTimeout(loadingTimer);
  state.pendingUser = user;
  state.route = 'loading';
  render();

  loadingTimer = setTimeout(() => {
    state.currentUser = user;
    state.pendingUser = null;
    state.route = ROLE_META[user.role].defaultRoute;
    saveState();
    render();
    showToast(`Signed in to ${ROLE_META[user.role].label}`, 'success');
  }, 1200);
}

function quickDemoLogin(role) {
  const user = state.users.find(u => u.role === role);
  if (user) startRoleLoginTransition(user);
}

function logout() {
  if (loadingTimer) clearTimeout(loadingTimer);
  const prevRole = state.currentUser?.role || 'Government';
  state.currentUser = null;
  state.pendingUser = null;
  // Logout ALWAYS redirects directly to Login page
  state.loginRoleTab = prevRole;
  state.route = 'login';
  saveState();
  render();
  showToast('Logged out — redirected to Login', 'info');
}

// ============================================================================
// SHARED BRAND, THEME, NOTIFICATIONS & SCOREBARS
// ============================================================================
function renderBrandLogo(clickable = true) {
  return `
    <button ${clickable ? `onclick="navigate('home')"` : ''} class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 brand-border-pill hover:scale-[1.03] transition">
      <span class="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 animate-gradient flex items-center justify-center text-white text-xs font-extrabold shadow-sm">G</span>
      <span class="font-display font-extrabold text-slate-900 dark:text-white tracking-tight text-base">Gov<span class="text-indigo-600 dark:text-indigo-400">Bridge</span></span>
    </button>
  `;
}

function renderThemeToggle() {
  return `
    <button onclick="toggleTheme()" title="Toggle Dark/Light Theme" class="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
      ${state.theme === 'dark' ? `
        <svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
      ` : `
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
      `}
    </button>
  `;
}

function openNotificationsModal() {
  state.notifications.forEach(n => n.unread = false);
  saveState();
  openModal(`
    <div class="space-y-4">
      <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
        <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Live Activity Feed</h2>
        <button onclick="closeModal(); render();" class="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl font-bold">&times;</button>
      </div>
      <div class="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
        ${state.notifications.map(n => `
          <div class="py-3 flex items-start justify-between gap-3">
            <div class="flex items-start gap-2.5">
              <span class="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
              <p class="text-sm text-slate-700 dark:text-slate-200">${escapeHtml(n.text)}</p>
            </div>
            <span class="text-[11px] font-mono text-slate-400 shrink-0">${escapeHtml(n.time)}</span>
          </div>
        `).join('')}
      </div>
      <div class="flex justify-end pt-2">
        <button onclick="closeModal(); render();" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Done</button>
      </div>
    </div>
  `);
}

function renderScoreBars(scores) {
  if (!scores) return '';
  const items = [
    { label: 'Innovation', val: scores.innovation, max: 25, color: 'bg-indigo-500' },
    { label: 'Feasibility', val: scores.feasibility, max: 25, color: 'bg-emerald-500' },
    { label: 'Cost', val: scores.cost, max: 20, color: 'bg-sky-500' },
    { label: 'Scalability', val: scores.scalability, max: 15, color: 'bg-violet-500' },
    { label: 'Team', val: scores.team, max: 15, color: 'bg-amber-500' }
  ];
  return `
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
      ${items.map(it => {
        const pct = Math.round((it.val / it.max) * 100);
        return `
          <div class="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700">
            <div class="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
              <span>${it.label}</span>
              <span class="text-slate-800 dark:text-slate-200">${it.val}/${it.max}</span>
            </div>
            <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full ${it.color} transition-all duration-500" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderPublicNav() {
  return `
    <header class="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <div class="w-full px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        ${renderBrandLogo(true)}
        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button onclick="navigate('home')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition ${state.route === 'home' ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : ''}">Home</button>
          <a href="#challenges" onclick="if(state.route!=='home'){navigate('home')}" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Challenges</a>
          <a href="#pipeline" onclick="if(state.route!=='home'){navigate('home')}" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">How It Works</a>
          <a href="#portals" onclick="if(state.route!=='home'){navigate('home')}" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Portals</a>
        </nav>
        <div class="flex items-center gap-2.5">
          ${renderThemeToggle()}
          ${state.currentUser ? `
            <button onclick="navigate('${ROLE_META[state.currentUser.role].defaultRoute}')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition shadow-sm">
              Open ${state.currentUser.role} Portal
            </button>
            <button onclick="logout()" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:bg-rose-50 hover:text-rose-600 transition">
              Logout
            </button>
          ` : `
            <button onclick="navigate('login')" class="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              Login
            </button>
            <button onclick="navigate('register')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition shadow-md shadow-indigo-600/20">
              Register
            </button>
          `}
        </div>
      </div>
    </header>
  `;
}

// ============================================================================
// CHALLENGE DETAIL MODAL
// ============================================================================
function openChallengeDetailModal(challengeId) {
  const ch = state.challenges.find(c => c.id === challengeId);
  if (!ch) return;

  const isStartup = state.currentUser?.role === 'Startup';
  const isGov = state.currentUser?.role === 'Government';

  openModal(`
    <div class="space-y-5">
      <div class="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div class="flex items-center gap-2 mb-1.5">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">${escapeHtml(ch.category)}</span>
            <span class="text-xs font-mono text-slate-400">${escapeHtml(ch.id)}</span>
          </div>
          <h2 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">${escapeHtml(ch.title)}</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(ch.department)} • ${escapeHtml(ch.location)}</p>
        </div>
        <button onclick="closeModal()" class="text-slate-400 hover:text-slate-700 dark:hover:text-white text-xl font-bold">&times;</button>
      </div>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <p class="text-[11px] text-slate-500 uppercase font-bold">Pilot Budget</p>
          <p class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">${escapeHtml(ch.budget)}</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <p class="text-[11px] text-slate-500 uppercase font-bold">Duration</p>
          <p class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">${escapeHtml(ch.pilotDuration)}</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <p class="text-[11px] text-slate-500 uppercase font-bold">Deadline</p>
          <p class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">${escapeHtml(ch.deadline)}</p>
        </div>
      </div>

      <div class="space-y-3 text-sm">
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Operational Problem</h4>
          <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(ch.problem)}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Expected Outcome</h4>
          <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(ch.outcome)}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Technical Scope</h4>
          <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(ch.technical)}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Startup Eligibility</h4>
          <p class="text-emerald-700 dark:text-emerald-400 font-medium">${escapeHtml(ch.eligibility)}</p>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2.5">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">Close</button>
        ${isStartup ? `
          <button onclick="closeModal(); state.startupTab='submit'; render();" class="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">Apply in Startup Portal</button>
        ` : !isGov && !state.currentUser ? `
          <button onclick="closeModal(); navigate('login', { loginRoleTab: 'Startup' })" class="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">Startup Login to Apply</button>
        ` : ''}
      </div>
    </div>
  `);
}

// ============================================================================
// 1. INTERACTIVE HOMEPAGE
// ============================================================================
function getFilteredChallenges() {
  const q = (state.challengeSearch || '').trim().toLowerCase();
  return state.challenges.filter(c => {
    if (c.status !== 'Active') return false;
    const catOk = state.selectedChallengeFilter === 'All' || c.category === state.selectedChallengeFilter;
    const searchOk = !q || c.title.toLowerCase().includes(q) || c.department.toLowerCase().includes(q) || c.problem.toLowerCase().includes(q);
    return catOk && searchOk;
  });
}

function renderChallengeCardsHtml() {
  const filtered = getFilteredChallenges();
  if (filtered.length === 0) {
    return `
      <div class="col-span-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
        <p class="font-display font-bold text-slate-800 dark:text-white">No matching challenges found</p>
        <p class="text-xs text-slate-500">Try clearing your search or selecting "All" categories.</p>
      </div>
    `;
  }
  return filtered.map(ch => `
    <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-xl flex flex-col justify-between gap-4 relative overflow-hidden">
      <div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-emerald-500"></div>
      <div class="space-y-2.5 pt-1">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">${escapeHtml(ch.category)}</span>
          <span class="text-[11px] font-medium text-slate-500">${escapeHtml(ch.deadline)}</span>
        </div>
        <div>
          <h3 class="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(ch.title)}</h3>
          <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(ch.department)}</p>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(ch.problem)}</p>
      </div>
      <div class="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-slate-800 dark:text-slate-200">${escapeHtml(ch.budget)}</span>
          <span class="text-slate-500">${escapeHtml(ch.pilotDuration)}</span>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="openChallengeDetailModal('${ch.id}')" class="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            Specs
          </button>
          <button onclick="navigate('login', { loginRoleTab: 'Startup' })" class="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition">
            Apply
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function handleChallengeSearchInput(val) {
  state.challengeSearch = val;
  const grid = document.getElementById('challenges-grid');
  if (grid) grid.innerHTML = renderChallengeCardsHtml();
}

function renderHome() {
  const categories = ['All', 'Water', 'Mobility', 'Healthcare', 'Sanitation'];
  const activeChallenges = state.challenges.filter(c => c.status === 'Active');
  const featured = activeChallenges[0] || state.challenges[0];
  const stepData = PIPELINE_STEPS[state.activePipelineStep] || PIPELINE_STEPS[0];

  return `
    ${renderPublicNav()}
    <main class="flex-1 w-full">
      <!-- Full-Bleed Animated Hero -->
      <section class="relative overflow-hidden hero-mesh grid-pattern border-b border-slate-200/80 dark:border-slate-800">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute top-32 -left-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16 relative">
          <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-7 space-y-6 animate-fade-in">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold shadow-sm">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                Public Sector Open Innovation &amp; Pilot-to-Procurement Platform
              </div>
              <h1 class="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
                Transforming Public Challenges Into <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500 animate-gradient">Startup Solutions.</span>
              </h1>
              <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Government departments publish real operational problems instead of rigid product tenders. Eligible startups apply with working solutions and 60-day pilot plans—without 3-year turnover barriers—and expert evaluators score every proposal transparently.
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-1">
                <button onclick="navigate('login')" class="px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/25 transform hover:-translate-y-0.5">
                  Open Portal Login →
                </button>
                <a href="#challenges" class="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                  Explore Active Challenges
                </a>
                <button onclick="openChallengeDetailModal('${featured.id}')" class="px-5 py-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold text-sm hover:bg-emerald-100 transition">
                  View Featured Specs
                </button>
              </div>

              <!-- Instant 1-Click Role Launchers -->
              <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Instant 1-Click Role Launchers (Live State Synced):</p>
                <div class="flex flex-wrap gap-2.5">
                  <button onclick="quickDemoLogin('Government')" class="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-sm hover:scale-105">
                    Government Officer
                  </button>
                  <button onclick="quickDemoLogin('Startup')" class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm hover:scale-105">
                    Startup Founder
                  </button>
                  <button onclick="quickDemoLogin('Evaluator')" class="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition shadow-sm hover:scale-105">
                    Technical Evaluator
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Interactive Comparison & Spotlight Card -->
            <div class="lg:col-span-5 space-y-4">
              <div class="animate-float bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4 relative overflow-hidden">
                <div class="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500 animate-gradient"></div>
                <div class="flex items-center justify-between pt-1">
                  <span class="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">Featured Challenge</span>
                  <span class="font-mono text-xs text-slate-400">${escapeHtml(featured.id)}</span>
                </div>
                <div>
                  <h3 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">${escapeHtml(featured.title)}</h3>
                  <p class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">${escapeHtml(featured.department)} • ${escapeHtml(featured.location)}</p>
                </div>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(featured.problem)}</p>
                <div class="grid grid-cols-3 gap-2.5 pt-1">
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                    <p class="text-[10px] font-bold uppercase text-slate-400">Budget</p>
                    <p class="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">${escapeHtml(featured.budget)}</p>
                  </div>
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                    <p class="text-[10px] font-bold uppercase text-slate-400">Pilot</p>
                    <p class="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">${escapeHtml(featured.pilotDuration)}</p>
                  </div>
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                    <p class="text-[10px] font-bold uppercase text-slate-400">Deadline</p>
                    <p class="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">${escapeHtml(featured.deadline)}</p>
                  </div>
                </div>
                <div class="flex gap-2.5 pt-2">
                  <button onclick="openChallengeDetailModal('${featured.id}')" class="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition">Full Specs</button>
                  <button onclick="quickDemoLogin('Startup')" class="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition">Apply as Startup</button>
                </div>
              </div>

              <!-- Interactive Legacy vs GovBridge Switch -->
              <div class="bg-white/90 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Why GovBridge?</span>
                  <div class="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">
                    <button onclick="state.compareMode='legacy'; render();" class="px-2.5 py-1 rounded-md transition ${state.compareMode === 'legacy' ? 'bg-rose-600 text-white' : 'text-slate-500'}">Legacy Tender</button>
                    <button onclick="state.compareMode='govbridge'; render();" class="px-2.5 py-1 rounded-md transition ${state.compareMode === 'govbridge' ? 'bg-emerald-600 text-white' : 'text-slate-500'}">GovBridge</button>
                  </div>
                </div>
                ${state.compareMode === 'legacy' ? `
                  <p class="text-xs text-rose-700 dark:text-rose-300 font-medium">Demands 3-year turnover &amp; fixed product specs. Early-stage startups are disqualified before testing, forcing departments to buy costly legacy systems.</p>
                ` : `
                  <p class="text-xs text-emerald-700 dark:text-emerald-300 font-medium">Departments post problems, DPIIT startups propose 60-day ward pilots, and experts score on a 100-point rubric—enabling fast, compliant procurement.</p>
                `}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Full-Width 4-Column Platform Metrics Strip -->
      <section class="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div class="w-full px-5 sm:px-8 lg:px-12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="card-hover p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900">
            <p class="font-display text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">${activeChallenges.length} Live</p>
            <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">Open Government Challenges</p>
          </div>
          <div class="card-hover p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900">
            <p class="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">0 Yr</p>
            <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">Turnover Barrier (DPIIT Eligible)</p>
          </div>
          <div class="card-hover p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900">
            <p class="font-display text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">100 Pt</p>
            <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">Weighted Jury Scoring Rubric</p>
          </div>
          <div class="card-hover p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900">
            <p class="font-display text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400">60 Days</p>
            <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">Time-Boxed Ward Pilot Track</p>
          </div>
        </div>
      </section>

      <!-- Full-Width Active Challenges Grid with Live Search -->
      <section id="challenges" class="w-full px-5 sm:px-8 lg:px-12 py-12">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Active Problem Challenges</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Search by keyword or filter by sector to inspect specifications.</p>
          </div>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input type="text" value="${escapeHtml(state.challengeSearch)}" oninput="handleChallengeSearchInput(this.value)" placeholder="Search challenges or departments..." class="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <div class="flex flex-wrap gap-1.5">
              ${categories.map(cat => `
                <button onclick="state.selectedChallengeFilter='${cat}'; render();" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition ${state.selectedChallengeFilter === cat ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}">
                  ${cat}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div id="challenges-grid" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          ${renderChallengeCardsHtml()}
        </div>
      </section>

      <!-- Interactive 4-Step Pipeline Explorer -->
      <section id="pipeline" class="w-full bg-white dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 px-5 sm:px-8 lg:px-12 py-12 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Interactive Procurement Pipeline</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400">Click any stage below to inspect how GovBridge works end-to-end.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${PIPELINE_STEPS.map((s, idx) => `
            <button onclick="state.activePipelineStep=${idx}; render();" class="text-left p-5 rounded-2xl border-2 transition cursor-pointer ${state.activePipelineStep === idx ? s.ring + ' shadow-md' : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-slate-300'}">
              <div class="flex items-start gap-3.5">
                <span class="w-9 h-9 rounded-xl ${s.color} font-extrabold text-xs flex items-center justify-center shrink-0">${s.num}</span>
                <div>
                  <h4 class="font-display text-sm font-bold text-slate-900 dark:text-white">${s.title}</h4>
                  <p class="text-[11px] font-semibold text-slate-500 mt-0.5">${s.actor}</p>
                </div>
              </div>
            </button>
          `).join('')}
        </div>

        <div class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-pop">
          <div class="space-y-1.5 max-w-3xl">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Stage ${stepData.num} • ${stepData.actor}</span>
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">${stepData.title}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">${stepData.desc}</p>
            <p class="text-xs font-mono text-emerald-700 dark:text-emerald-400 pt-1">${stepData.example}</p>
          </div>
          <button onclick="quickDemoLogin('${stepData.role}')" class="px-5 py-2.5 rounded-xl ${stepData.color} text-xs font-bold hover:opacity-95 transition shrink-0 shadow-sm">
            Try ${stepData.role} Portal →
          </button>
        </div>
      </section>

      <!-- Three Role Portals -->
      <section id="portals" class="w-full bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-5 sm:px-8 lg:px-12 py-12">
        <div class="grid md:grid-cols-3 gap-6">
          <div class="card-hover rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-6 space-y-3">
            <span class="inline-block px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold">Government</span>
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">Command &amp; Pilot Portal</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">Post challenges, verify startup eligibility, launch ward pilots, and sign off procurement.</p>
            <button onclick="navigate('login', { loginRoleTab: 'Government' })" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-1 inline-block">Sign in as Government →</button>
          </div>
          <div class="card-hover rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-6 space-y-3">
            <span class="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">Startup</span>
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">Innovation &amp; Proposal Hub</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">Explore challenges, submit pilot plans with DPIIT ID, and view read-only jury results.</p>
            <button onclick="navigate('login', { loginRoleTab: 'Startup' })" class="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-1 inline-block">Sign in as Startup →</button>
          </div>
          <div class="card-hover rounded-2xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-slate-900 p-6 space-y-3">
            <span class="inline-block px-3 py-1 rounded-full bg-amber-600 text-white text-xs font-bold">Evaluator</span>
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">Jury Scoring Console</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">Declare COI, evaluate proposals on a 100-point rubric, and recommend pilot finalists.</p>
            <button onclick="navigate('login', { loginRoleTab: 'Evaluator' })" class="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline pt-1 inline-block">Sign in as Evaluator →</button>
          </div>
        </div>
      </section>
    </main>
    <footer class="w-full bg-slate-950 text-slate-400 py-6 text-xs border-t border-slate-800">
      <div class="w-full px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span class="font-display font-bold text-white">GovBridge</span>
        <div class="flex items-center gap-4">
          <span>Outcome-Based Public Innovation &amp; Startup Pilot Procurement</span>
          <button onclick="resetDemoData()" class="text-rose-400 hover:underline font-semibold">Reset Demo Data</button>
        </div>
      </div>
    </footer>
  `;
}

// ============================================================================
// 2. LOGIN & REGISTER PAGES
// ============================================================================
function renderAuthPage(mode = 'login') {
  const role = state.loginRoleTab || 'Government';
  const meta = ROLE_META[role];
  const roles = ['Government', 'Startup', 'Evaluator'];

  const tabStyles = {
    Government: role === 'Government' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800',
    Startup: role === 'Startup' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800',
    Evaluator: role === 'Evaluator' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
  };

  return `
    ${renderPublicNav()}
    <main class="flex-1 hero-mesh grid-pattern flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-7 space-y-6 animate-slide-up">
        <div class="text-center space-y-1.5">
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            ${mode === 'login' ? 'Portal Sign In' : 'Create Portal Account'}
          </h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Choose your role portal to continue</p>
        </div>

        <div class="grid grid-cols-3 gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          ${roles.map(r => `
            <button type="button" onclick="state.loginRoleTab='${r}'; render();" class="py-2 rounded-xl text-xs font-bold transition ${tabStyles[r]}">
              ${r}
            </button>
          `).join('')}
        </div>

        ${mode === 'login' ? `
          <form onsubmit="handleLoginSubmit(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input id="login-email" type="email" required value="${escapeHtml(meta.demoEmail)}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <input id="login-password" type="password" required value="${escapeHtml(meta.demoPass)}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl ${meta.bgClass} text-white font-semibold text-sm transition shadow-md">
              Sign In to ${role} Portal
            </button>
          </form>

          <div class="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">Quick Demo Access</p>
            <div class="grid grid-cols-3 gap-2">
              <button type="button" onclick="quickDemoLogin('Government')" class="py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 transition">Demo Gov</button>
              <button type="button" onclick="quickDemoLogin('Startup')" class="py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition">Demo Startup</button>
              <button type="button" onclick="quickDemoLogin('Evaluator')" class="py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 transition">Demo Jury</button>
            </div>
          </div>

          <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span class="text-slate-500 dark:text-slate-400">New to GovBridge?</span>
            <button onclick="navigate('register')" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Register as ${role}</button>
          </div>
        ` : `
          <form onsubmit="handleRegisterSubmit(event)" class="space-y-3.5">
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input id="reg-name" type="text" required placeholder="e.g. Priya Sharma" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">${role === 'Government' ? 'Department / Municipality' : role === 'Startup' ? 'Startup Name' : 'Organization / Jury Panel'}</label>
              <input id="reg-org" type="text" required placeholder="${role === 'Government' ? 'e.g. Pune Smart City Cell' : role === 'Startup' ? 'e.g. GreenFlow Labs' : 'e.g. IIT Urban Tech Panel'}" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">${role === 'Startup' ? 'DPIIT Recognition ID' : 'Designation / Role'}</label>
              <input id="reg-detail" type="text" required placeholder="${role === 'Startup' ? 'e.g. DIPP12345' : 'e.g. Senior Officer'}" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input id="reg-email" type="email" required placeholder="you@organization.in" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <input id="reg-password" type="password" required minlength="4" placeholder="Create password" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl ${meta.bgClass} text-white font-semibold text-sm transition shadow-md">
              Create ${role} Account
            </button>
          </form>

          <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span class="text-slate-500 dark:text-slate-400">Already registered?</span>
            <button onclick="navigate('login')" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Back to Login</button>
          </div>
        `}
      </div>
    </main>
  `;
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const role = state.loginRoleTab;
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const user = state.users.find(u => u.role === role && u.email.toLowerCase() === email && u.password === password);
  if (!user) {
    showToast(`Invalid credentials for ${role} portal.`, 'error');
    return;
  }
  startRoleLoginTransition(user);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const role = state.loginRoleTab;
  const name = document.getElementById('reg-name').value.trim();
  const org = document.getElementById('reg-org').value.trim();
  const detail = document.getElementById('reg-detail').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;

  if (state.users.some(u => u.email.toLowerCase() === email)) {
    showToast('An account with this email already exists.', 'error');
    return;
  }

  const newUser = { id: `U-${Date.now()}`, name, email, password, role, org, detail };
  state.users.push(newUser);
  saveState();
  startRoleLoginTransition(newUser);
}

// ============================================================================
// 3. ROLE-SPECIFIC LOADING SCREENS
// ============================================================================
function renderRoleLoading() {
  const user = state.pendingUser || state.currentUser || { role: 'Government', name: 'User', org: '' };
  const meta = ROLE_META[user.role];

  const theme = {
    Government: {
      bg: 'from-indigo-950 via-indigo-900 to-slate-950',
      ring: 'border-indigo-400 border-t-white',
      bar: 'bg-indigo-400',
      pill: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40'
    },
    Startup: {
      bg: 'from-emerald-950 via-teal-900 to-slate-950',
      ring: 'border-emerald-400 border-t-white',
      bar: 'bg-emerald-400',
      pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
    },
    Evaluator: {
      bg: 'from-amber-950 via-orange-950 to-slate-950',
      ring: 'border-amber-400 border-t-white',
      bar: 'bg-amber-400',
      pill: 'bg-amber-500/20 text-amber-200 border-amber-400/40'
    }
  }[user.role];

  return `
    <div class="min-h-screen bg-gradient-to-br ${theme.bg} text-white flex items-center justify-center p-6">
      <div class="max-w-md w-full text-center space-y-6 animate-fade-in">
        <div class="inline-block px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${theme.pill} animate-pulse-ring">
          ${meta.label}
        </div>
        <div class="w-16 h-16 mx-auto rounded-full border-4 ${theme.ring} animate-spin-slow"></div>
        <div class="space-y-2">
          <h2 class="font-display text-2xl font-extrabold">${meta.loadingTitle}</h2>
          <p class="text-sm text-slate-300 leading-relaxed">${meta.loadingSub}</p>
        </div>
        <div class="w-full h-2 bg-white/15 rounded-full overflow-hidden">
          <div class="h-full ${theme.bar} rounded-full animate-progress"></div>
        </div>
        <p class="text-xs text-slate-400">Authenticated as <strong class="text-white">${escapeHtml(user.name)}</strong> • ${escapeHtml(user.org)}</p>
      </div>
    </div>
  `;
}

// ============================================================================
// PORTAL SHELL (FULL-SCREEN SIDEBAR + LIVE NOTIFICATIONS)
// ============================================================================
function renderPortalShell(tabs, activeTab, onTabFn, contentHtml) {
  const user = state.currentUser;
  const meta = ROLE_META[user.role];
  const unreadCount = state.notifications.filter(n => n.unread).length;

  return `
    <header class="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div class="w-full px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          ${renderBrandLogo(false)}
          <span class="hidden sm:inline-flex px-3 py-1 rounded-full border text-xs font-bold ${meta.badgeClass}">
            ${meta.label}
          </span>
        </div>

        <div class="flex items-center gap-2.5">
          <button onclick="openNotificationsModal()" title="Live Activity Feed" class="relative p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            ${unreadCount > 0 ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">${unreadCount}</span>` : ''}
          </button>
          ${renderThemeToggle()}
          <div class="hidden md:block text-right pl-1">
            <p class="text-xs font-bold text-slate-900 dark:text-white">${escapeHtml(user.name)}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(user.org)}</p>
          </div>
          <button onclick="logout()" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition">
            Logout
          </button>
        </div>
      </div>
    </header>

    <div class="flex-1 w-full flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      <aside class="lg:w-72 shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-4">
        <p class="hidden lg:block px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">${meta.short} Navigation</p>
        <div class="flex lg:flex-col gap-1.5 overflow-x-auto">
          ${tabs.map(t => `
            <button onclick="${onTabFn}('${t.id}')" class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === t.id ? `${meta.bgClass} text-white shadow-sm` : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}">
              <span>${t.label}</span>
              ${t.badge !== undefined ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${activeTab === t.id ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">${t.badge}</span>` : ''}
            </button>
          `).join('')}
        </div>
      </aside>

      <main class="flex-1 min-w-0 p-5 sm:p-8 animate-fade-in">
        ${contentHtml}
      </main>
    </div>
  `;
}

// ============================================================================
// 4. GOVERNMENT PORTAL (6 TABS — ZERO STARTUP APPLY UI)
// ============================================================================
function renderGovernmentPortal() {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'post', label: 'Post Challenge' },
    { id: 'manage', label: 'Manage Challenges', badge: state.challenges.length },
    { id: 'applications', label: 'Applications & Eligibility', badge: state.applications.length },
    { id: 'pilots', label: 'Shortlisting & Pilots', badge: state.pilots.length },
    { id: 'procurement', label: 'Validation & Procurement' }
  ];

  let body = '';
  if (state.govTab === 'overview') {
    const activeCount = state.challenges.filter(c => c.status === 'Active').length;
    const verifiedApps = state.applications.filter(a => a.eligibilityStatus === 'Verified').length;
    body = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Government Command Overview</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400">Manage problem challenges, startup eligibility, and ward pilots.</p>
          </div>
          <button onclick="setGovTab('post')" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition shadow-sm">
            + Post New Challenge
          </button>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${[
            { label: 'Active Challenges', val: activeCount, color: 'text-indigo-600 dark:text-indigo-400' },
            { label: 'Startup Proposals', val: state.applications.length, color: 'text-emerald-600 dark:text-emerald-400' },
            { label: 'Eligibility Verified', val: verifiedApps, color: 'text-sky-600 dark:text-sky-400' },
            { label: 'Active Pilots', val: state.pilots.length, color: 'text-amber-600 dark:text-amber-400' }
          ].map(k => `
            <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">${k.label}</p>
              <p class="font-display text-3xl font-extrabold ${k.color} mt-1">${k.val}</p>
            </div>
          `).join('')}
        </div>

        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 class="font-display text-base font-bold text-slate-900 dark:text-white">Recent Startup Submissions</h2>
          <div class="divide-y divide-slate-100 dark:divide-slate-800">
            ${state.applications.slice(0, 4).map(a => `
              <div class="py-3 flex items-center justify-between gap-3">
                <div>
                  <p class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(a.startupName)} <span class="font-mono text-xs text-slate-400">(${escapeHtml(a.dpiit)})</span></p>
                  <p class="text-xs text-slate-500">${escapeHtml(a.challengeTitle)}</p>
                </div>
                <button onclick="setGovTab('applications')" class="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 transition">Review</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (state.govTab === 'post') {
    body = `
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Publish New Problem Challenge</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Describe the operational problem and expected pilot outcome using the standard template.</p>
        </div>
        <form onsubmit="handlePostChallenge(event)" class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Challenge Title</label>
              <input id="gov-ch-title" type="text" required placeholder="e.g. Automated Pothole Detection" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Category</label>
              <select id="gov-ch-cat" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
                <option>Water</option><option>Mobility</option><option>Healthcare</option><option>Sanitation</option>
              </select>
            </div>
          </div>
          <div class="grid sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Pilot Budget</label>
              <input id="gov-ch-budget" type="text" required placeholder="₹12–15 Lakh" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Pilot Duration</label>
              <input id="gov-ch-duration" type="text" required value="60 Days" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Deadline</label>
              <input id="gov-ch-deadline" type="text" required value="30 Mar 2027" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">Operational Problem Statement</label>
            <textarea id="gov-ch-problem" rows="3" required placeholder="What operational problem does your department face?" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"></textarea>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Expected Measurable Outcome</label>
              <input id="gov-ch-outcome" type="text" required placeholder="e.g. 90% detection accuracy in 1 ward" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Technical Scope</label>
              <input id="gov-ch-tech" type="text" required placeholder="e.g. IoT sensors + GIS dashboard" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition shadow-md">
              Publish Challenge
            </button>
          </div>
        </form>
      </div>
    `;
  } else if (state.govTab === 'manage') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Manage Department Challenges</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Toggle status or inspect full challenge specifications.</p>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          ${state.challenges.map(ch => `
            <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">${escapeHtml(ch.category)}</span>
                <button onclick="toggleChallengeStatus('${ch.id}')" class="px-2.5 py-0.5 rounded-full text-xs font-bold transition ${ch.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600'}">
                  ${escapeHtml(ch.status)} (Toggle)
                </button>
              </div>
              <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(ch.title)}</h3>
              <p class="text-xs text-slate-600 dark:text-slate-300">${escapeHtml(ch.problem)}</p>
              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span class="font-semibold">${escapeHtml(ch.budget)} • ${escapeHtml(ch.pilotDuration)}</span>
                <button onclick="openChallengeDetailModal('${ch.id}')" class="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">View Specs</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (state.govTab === 'applications') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Applications &amp; Eligibility Desk</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Verify DPIIT credentials and review jury scores.</p>
        </div>
        <div class="space-y-4">
          ${state.applications.map(app => `
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="space-y-1.5 max-w-2xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-display font-bold text-base">${escapeHtml(app.startupName)}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono">${escapeHtml(app.dpiit)}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${app.eligibilityStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-50 text-amber-700'}">Eligibility: ${escapeHtml(app.eligibilityStatus)}</span>
                  </div>
                  <p class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${escapeHtml(app.challengeTitle)}</p>
                  <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(app.solution)}</p>
                  <p class="text-xs text-slate-500">Pilot: ${escapeHtml(app.pilotPlan)} • Cost: <strong>${escapeHtml(app.costEstimate)}</strong></p>
                </div>
                <div class="flex flex-col items-start md:items-end gap-2 shrink-0">
                  <span class="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    Jury Score: ${app.evaluated ? `<span class="text-indigo-600 dark:text-indigo-400">${app.scores.total}/100</span>` : 'Pending'}
                  </span>
                  <div class="flex gap-2">
                    <button onclick="toggleEligibility('${app.id}')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                      ${app.eligibilityStatus === 'Verified' ? 'Mark Pending' : 'Verify DPIIT'}
                    </button>
                    ${app.stage !== 'Pilot Active' ? `
                      <button onclick="launchPilotFromApp('${app.id}')" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">
                        Shortlist &amp; Pilot
                      </button>
                    ` : `<span class="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">Pilot Active</span>`}
                  </div>
                </div>
              </div>
              ${app.evaluated ? renderScoreBars(app.scores) : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (state.govTab === 'pilots') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Shortlisting &amp; Live Pilot Tracker</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Track ward deployment milestones in real time.</p>
        </div>
        <div class="space-y-4">
          ${state.pilots.map(pl => {
            const doneCount = pl.milestones.filter(m => m.done).length;
            const pct = Math.round((doneCount / pl.milestones.length) * 100);
            return `
              <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 class="font-display text-lg font-bold">${escapeHtml(pl.challengeTitle)}</h3>
                    <p class="text-xs text-slate-500">Startup: <strong>${escapeHtml(pl.startupName)}</strong> • ${escapeHtml(pl.duration)} • ${escapeHtml(pl.budget)}</p>
                  </div>
                  <span class="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">${pct}% Complete</span>
                </div>
                <div class="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div class="h-full bg-indigo-600 transition-all duration-500" style="width:${pct}%"></div>
                </div>
                <div class="grid sm:grid-cols-2 gap-3">
                  ${pl.milestones.map((m, idx) => `
                    <label class="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <input type="checkbox" ${m.done ? 'checked' : ''} onchange="togglePilotMilestone('${pl.id}', ${idx})" class="w-4 h-4 accent-indigo-600 rounded" />
                      <span class="text-sm ${m.done ? 'line-through text-slate-400' : 'font-medium'}">${escapeHtml(m.title)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Independent Validation &amp; Procurement</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Validate pilot KPIs before issuing compliant public procurement orders.</p>
        </div>
        <div class="space-y-4">
          ${state.pilots.map(pl => `
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${pl.validated ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${escapeHtml(pl.procurementStatus)}</span>
                <h3 class="font-display text-lg font-bold">${escapeHtml(pl.startupName)} — ${escapeHtml(pl.challengeTitle)}</h3>
                <p class="text-xs text-slate-500">Budget: ${escapeHtml(pl.budget)} • Duration: ${escapeHtml(pl.duration)}</p>
              </div>
              <button onclick="approveProcurement('${pl.id}')" class="px-4 py-2.5 rounded-xl ${pl.validated ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'} text-xs font-semibold transition shrink-0">
                ${pl.validated ? 'Approved for Scale-Up ✓' : 'Validate & Approve Procurement'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return renderPortalShell(tabs, state.govTab, 'setGovTab', body);
}

function setGovTab(tab) {
  state.govTab = tab;
  saveState();
  render();
}

function handlePostChallenge(e) {
  e.preventDefault();
  const title = document.getElementById('gov-ch-title').value.trim();
  state.challenges.unshift({
    id: `CH-${Math.floor(200 + Math.random() * 700)}`,
    title,
    department: state.currentUser.org,
    category: document.getElementById('gov-ch-cat').value,
    location: 'Municipal Zone',
    budget: document.getElementById('gov-ch-budget').value.trim(),
    pilotDuration: document.getElementById('gov-ch-duration').value.trim(),
    deadline: document.getElementById('gov-ch-deadline').value.trim(),
    status: 'Active',
    problem: document.getElementById('gov-ch-problem').value.trim(),
    outcome: document.getElementById('gov-ch-outcome').value.trim(),
    technical: document.getElementById('gov-ch-tech').value.trim(),
    eligibility: 'DPIIT-recognized startups or MSMEs (no 3-year turnover barrier).'
  });
  addNotification(`New challenge published: ${title}`);
  saveState();
  triggerConfetti();
  state.govTab = 'manage';
  render();
  showToast('Challenge published to Startups!', 'success');
}

function toggleChallengeStatus(id) {
  const ch = state.challenges.find(c => c.id === id);
  if (!ch) return;
  ch.status = ch.status === 'Active' ? 'Closed' : 'Active';
  saveState();
  render();
}

function toggleEligibility(appId) {
  const app = state.applications.find(a => a.id === appId);
  if (!app) return;
  app.eligibilityStatus = app.eligibilityStatus === 'Verified' ? 'Pending' : 'Verified';
  saveState();
  render();
}

function launchPilotFromApp(appId) {
  const app = state.applications.find(a => a.id === appId);
  if (!app) return;
  app.stage = 'Pilot Active';
  if (!state.pilots.some(p => p.startupName === app.startupName && p.challengeTitle === app.challengeTitle)) {
    state.pilots.unshift({
      id: `PL-${Math.floor(10 + Math.random() * 89)}`,
      challengeTitle: app.challengeTitle,
      department: state.currentUser.org,
      startupName: app.startupName,
      duration: '60 Days',
      budget: app.costEstimate,
      validated: false,
      procurementStatus: 'Pilot In Progress',
      milestones: [
        { title: 'Site Survey & Kickoff', done: true },
        { title: 'Hardware / Software Deployment', done: false },
        { title: 'Mid-Pilot Performance Audit', done: false },
        { title: 'Final Independent Validation Sign-off', done: false }
      ]
    });
  }
  addNotification(`${app.startupName} approved for 60-day pilot!`);
  saveState();
  triggerConfetti();
  state.govTab = 'pilots';
  render();
  showToast(`${app.startupName} approved for Pilot!`, 'success');
}

function togglePilotMilestone(pilotId, idx) {
  const pl = state.pilots.find(p => p.id === pilotId);
  if (!pl) return;
  pl.milestones[idx].done = !pl.milestones[idx].done;
  if (pl.milestones[idx].done) {
    addNotification(`${pl.startupName} completed: ${pl.milestones[idx].title}`);
  }
  saveState();
  render();
}

function approveProcurement(pilotId) {
  const pl = state.pilots.find(p => p.id === pilotId);
  if (!pl) return;
  pl.validated = true;
  pl.procurementStatus = 'Procurement Approved';
  addNotification(`Procurement approved for ${pl.startupName}`);
  saveState();
  triggerConfetti();
  render();
  showToast('Pilot validated & approved for procurement!', 'success');
}

// ============================================================================
// 5. STARTUP PORTAL (5 TABS — NO POST CHALLENGE, READ-ONLY RESULTS)
// ============================================================================
function renderStartupPortal() {
  const myOrg = state.currentUser.org;
  const myApps = state.applications.filter(a => a.startupName.toLowerCase() === myOrg.toLowerCase());
  const myPilots = state.pilots.filter(p => p.startupName.toLowerCase() === myOrg.toLowerCase());
  const activeChallenges = state.challenges.filter(c => c.status === 'Active');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'explore', label: 'Explore Challenges', badge: activeChallenges.length },
    { id: 'submit', label: 'Submit Proposal' },
    { id: 'applications', label: 'My Applications & Results', badge: myApps.length },
    { id: 'pilots', label: 'My Pilots & Docs', badge: myPilots.length }
  ];

  let body = '';
  if (state.startupTab === 'overview') {
    body = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Startup Innovation Hub</h1>
            <p class="text-sm text-slate-500 dark:text-slate-400">DPIIT ID: <span class="font-mono font-semibold text-emerald-600">${escapeHtml(state.currentUser.detail)}</span> • Direct Pilot Access</p>
          </div>
          <button onclick="setStartupTab('submit')" class="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition shadow-sm">
            + Submit New Proposal
          </button>
        </div>

        <div class="grid sm:grid-cols-3 gap-4">
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">Open Challenges</p>
            <p class="font-display text-3xl font-extrabold text-emerald-600 mt-1">${activeChallenges.length}</p>
          </div>
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">My Proposals</p>
            <p class="font-display text-3xl font-extrabold text-indigo-600 mt-1">${myApps.length}</p>
          </div>
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">Active Pilots</p>
            <p class="font-display text-3xl font-extrabold text-amber-600 mt-1">${myPilots.length}</p>
          </div>
        </div>
      </div>
    `;
  } else if (state.startupTab === 'explore') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Explore Open Challenges</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Apply directly with your solution and pilot plan — no 3-year turnover barrier.</p>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          ${activeChallenges.map(ch => {
            const applied = myApps.some(a => a.challengeId === ch.id);
            return `
              <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">${escapeHtml(ch.category)}</span>
                    <span class="text-xs text-slate-500">Deadline: ${escapeHtml(ch.deadline)}</span>
                  </div>
                  <h3 class="font-display text-lg font-bold">${escapeHtml(ch.title)}</h3>
                  <p class="text-xs text-slate-500">${escapeHtml(ch.department)}</p>
                  <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(ch.problem)}</p>
                </div>
                <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span class="text-xs font-bold">${escapeHtml(ch.budget)}</span>
                  <div class="flex gap-2">
                    <button onclick="openChallengeDetailModal('${ch.id}')" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold">Specs</button>
                    ${applied ? `<span class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Applied ✓</span>` : `<button onclick="setStartupTab('submit')" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">Apply</button>`}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else if (state.startupTab === 'submit') {
    body = `
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Submit Pilot Proposal</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Standardized application evaluated fairly on technical merit and cost.</p>
        </div>
        <form onsubmit="handleStartupProposalSubmit(event)" class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Select Challenge</label>
              <select id="stp-ch-id" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
                ${activeChallenges.map(c => `<option value="${c.id}">${escapeHtml(c.title)} (${escapeHtml(c.budget)})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">DPIIT Recognition ID</label>
              <input id="stp-dpiit" type="text" required value="${escapeHtml(state.currentUser.detail || 'DIPP00001')}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Estimated Pilot Cost</label>
              <input id="stp-cost" type="text" required placeholder="e.g. ₹11.5 Lakh" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Pilot Execution Plan</label>
              <input id="stp-plan" type="text" required placeholder="e.g. 60 days in 1 ward with weekly KPIs" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">Proposed Solution Summary</label>
            <textarea id="stp-solution" rows="3" required placeholder="Explain how your technology solves the department's problem..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"></textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">Hardware / Software Modules</label>
            <input id="stp-tech" type="text" required placeholder="e.g. Edge IoT Node + Cloud Analytics Console" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
          </div>
          <div class="flex justify-end">
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition shadow-md">
              Submit Proposal
            </button>
          </div>
        </form>
      </div>
    `;
  } else if (state.startupTab === 'applications') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">My Applications &amp; Jury Results</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">View your submission status and strictly read-only evaluator scores.</p>
        </div>
        ${myApps.length === 0 ? `
          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
            No proposals submitted yet.
          </div>
        ` : myApps.map(app => `
          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-display text-lg font-bold">${escapeHtml(app.challengeTitle)}</h3>
                <p class="text-xs text-slate-500">Cost: ${escapeHtml(app.costEstimate)} • DPIIT: ${escapeHtml(app.dpiit)}</p>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-bold ${app.stage === 'Pilot Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${escapeHtml(app.stage)}</span>
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(app.solution)}</p>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Evaluator Result (Read-Only)</span>
                ${app.evaluated ? `<span class="font-display text-xl font-extrabold text-emerald-600">${app.scores.total}/100</span>` : `<span class="text-xs font-semibold text-slate-400">Pending Review</span>`}
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-300">${app.evaluated ? escapeHtml(app.evalFeedback) : 'Your proposal is currently in the evaluation queue.'}</p>
              ${app.evaluated ? renderScoreBars(app.scores) : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    body = `
      <div class="space-y-6">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">My Pilots &amp; Statutory Documents</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Read-only pilot milestone progress and verified company documents.</p>
        </div>
        ${myPilots.map(pl => {
          const doneCount = pl.milestones.filter(m => m.done).length;
          const pct = Math.round((doneCount / pl.milestones.length) * 100);
          return `
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-display text-lg font-bold">${escapeHtml(pl.challengeTitle)}</h3>
                  <p class="text-xs text-slate-500">${escapeHtml(pl.department)} • ${escapeHtml(pl.duration)}</p>
                </div>
                <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">${pct}% Complete</span>
              </div>
              <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-600 transition-all duration-500" style="width:${pct}%"></div>
              </div>
              <div class="grid sm:grid-cols-2 gap-2.5">
                ${pl.milestones.map(m => `
                  <div class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm">
                    <span class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${m.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}">${m.done ? '✓' : '•'}</span>
                    <span>${escapeHtml(m.title)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}

        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h3 class="font-display text-base font-bold">Verified Startup Documents</h3>
          <div class="divide-y divide-slate-100 dark:divide-slate-800">
            ${state.documents.map(d => `
              <div class="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <p class="font-semibold text-slate-900 dark:text-white">${escapeHtml(d.name)}</p>
                  <p class="font-mono text-slate-400">${escapeHtml(d.code)}</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">${escapeHtml(d.status)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return renderPortalShell(tabs, state.startupTab, 'setStartupTab', body);
}

function setStartupTab(tab) {
  state.startupTab = tab;
  saveState();
  render();
}

function handleStartupProposalSubmit(e) {
  e.preventDefault();
  const chId = document.getElementById('stp-ch-id').value;
  const ch = state.challenges.find(c => c.id === chId);
  if (!ch) return;

  state.applications.unshift({
    id: `APP-${Math.floor(300 + Math.random() * 600)}`,
    challengeId: ch.id,
    challengeTitle: ch.title,
    startupName: state.currentUser.org,
    founder: state.currentUser.name,
    dpiit: document.getElementById('stp-dpiit').value.trim(),
    costEstimate: document.getElementById('stp-cost').value.trim(),
    pilotPlan: document.getElementById('stp-plan').value.trim(),
    solution: document.getElementById('stp-solution').value.trim(),
    techDetails: document.getElementById('stp-tech').value.trim(),
    eligibilityStatus: 'Verified',
    stage: 'Under Evaluation',
    evaluated: false,
    recommendation: '',
    scores: null,
    evalFeedback: ''
  });
  addNotification(`${state.currentUser.org} submitted a proposal for ${ch.title}`);
  saveState();
  triggerConfetti();
  state.startupTab = 'applications';
  render();
  showToast('Proposal submitted for Jury Evaluation!', 'success');
}

// ============================================================================
// 6. EVALUATOR PORTAL (4 TABS — CLEAN RUBRIC, ZERO CROSS-ROLE UI)
// ============================================================================
function renderEvaluatorPortal() {
  const pending = state.applications.filter(a => !a.evaluated);
  const completed = state.applications.filter(a => a.evaluated);
  const avgScore = completed.length ? Math.round(completed.reduce((s, a) => s + a.scores.total, 0) / completed.length) : 0;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'queue', label: 'Evaluation Queue', badge: pending.length },
    { id: 'scorecard', label: 'Scorecard Console' },
    { id: 'completed', label: 'Completed Reviews', badge: completed.length }
  ];

  let body = '';
  if (state.evalTab === 'overview') {
    body = `
      <div class="space-y-6">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Evaluator Jury Console</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Independent weighted scoring on standardized startup proposals.</p>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">Pending Queue</p>
            <p class="font-display text-3xl font-extrabold text-amber-600 mt-1">${pending.length}</p>
          </div>
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">Completed Reviews</p>
            <p class="font-display text-3xl font-extrabold text-emerald-600 mt-1">${completed.length}</p>
          </div>
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <p class="text-xs font-semibold text-slate-500">Average Score</p>
            <p class="font-display text-3xl font-extrabold text-indigo-600 mt-1">${avgScore}/100</p>
          </div>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-display text-base font-bold">Conflict-of-Interest Declaration</h3>
            <p class="text-xs text-slate-500 mt-0.5">Confirm you have no financial or personal interest in the assigned startups.</p>
          </div>
          <button onclick="state.evaluatorCoiDeclared=!state.evaluatorCoiDeclared; saveState(); render();" class="px-4 py-2 rounded-xl text-xs font-bold transition ${state.evaluatorCoiDeclared ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-600 text-white'}">
            ${state.evaluatorCoiDeclared ? 'COI Declared ✓' : 'Declare COI'}
          </button>
        </div>
      </div>
    `;
  } else if (state.evalTab === 'queue') {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Proposal Evaluation Queue</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">Select a proposal to open the 100-point weighted scorecard.</p>
        </div>
        ${pending.length === 0 ? `
          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
            All proposals have been evaluated!
          </div>
        ` : pending.map(app => `
          <div class="card-hover bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1.5 max-w-2xl">
              <div class="flex items-center gap-2">
                <span class="font-display font-bold text-base">${escapeHtml(app.startupName)}</span>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">Pending Review</span>
              </div>
              <p class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${escapeHtml(app.challengeTitle)}</p>
              <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(app.solution)}</p>
              <p class="text-xs text-slate-500">Pilot: ${escapeHtml(app.pilotPlan)} • Cost: ${escapeHtml(app.costEstimate)}</p>
            </div>
            <button onclick="openScorecardForApp('${app.id}')" class="px-5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 transition shrink-0">
              Open Scorecard
            </button>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.evalTab === 'scorecard') {
    const app = state.applications.find(a => a.id === state.selectedScoringAppId) || pending[0] || state.applications[0];
    body = `
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h1 class="font-display text-xl font-extrabold">Scorecard: ${escapeHtml(app.startupName)}</h1>
            <p class="text-xs text-slate-500">${escapeHtml(app.challengeTitle)} • Cost: ${escapeHtml(app.costEstimate)}</p>
          </div>
          <select onchange="state.selectedScoringAppId=this.value; render();" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold">
            ${state.applications.map(a => `<option value="${a.id}" ${a.id === app.id ? 'selected' : ''}>${escapeHtml(a.startupName)} (${a.evaluated ? 'Scored' : 'Pending'})</option>`).join('')}
          </select>
        </div>

        <form onsubmit="handleScoreSubmit(event, '${app.id}')" class="space-y-4">
          ${[
            { id: 's-inn', label: 'Innovation & Novelty', max: 25, val: 21 },
            { id: 's-fea', label: 'Technical Feasibility', max: 25, val: 20 },
            { id: 's-cos', label: 'Cost Effectiveness', max: 20, val: 16 },
            { id: 's-sca', label: 'Scalability', max: 15, val: 12 },
            { id: 's-tea', label: 'Team Capability', max: 15, val: 12 }
          ].map(c => `
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1">
                <span>${c.label}</span>
                <span id="${c.id}-val" class="text-amber-600 font-bold">${c.val} / ${c.max}</span>
              </div>
              <input id="${c.id}" type="range" min="0" max="${c.max}" value="${c.val}" oninput="updateScorePreview()" class="rubric-slider" />
            </div>
          `).join('')}

          <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-between">
            <span class="text-xs font-bold uppercase text-amber-800 dark:text-amber-300">Weighted Total Score</span>
            <span id="s-total-preview" class="font-display text-2xl font-extrabold text-amber-700 dark:text-amber-400">81 / 100</span>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold mb-1">Recommendation</label>
              <select id="s-rec" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
                <option>Recommend for Pilot</option>
                <option>Hold for Clarification</option>
                <option>Not Recommended</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Jury Feedback</label>
              <input id="s-feedback" type="text" required placeholder="Key strengths and pilot readiness notes..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm" />
            </div>
          </div>

          <div class="flex justify-end">
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 transition shadow-md">
              Submit Official Evaluation
            </button>
          </div>
        </form>
      </div>
    `;
  } else {
    body = `
      <div class="space-y-5">
        <div>
          <h1 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Completed Reviews</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400">All scored proposals and jury recommendations.</p>
        </div>
        <div class="space-y-4">
          ${completed.map(app => `
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="font-display font-bold text-base">${escapeHtml(app.startupName)}</span>
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">${escapeHtml(app.recommendation || app.stage)}</span>
                  </div>
                  <p class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${escapeHtml(app.challengeTitle)}</p>
                  <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(app.evalFeedback)}</p>
                </div>
                <div class="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center shrink-0">
                  <p class="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Score</p>
                  <p class="font-display text-2xl font-extrabold text-amber-700 dark:text-amber-400">${app.scores.total}<span class="text-xs">/100</span></p>
                </div>
              </div>
              ${renderScoreBars(app.scores)}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return renderPortalShell(tabs, state.evalTab, 'setEvalTab', body);
}

function setEvalTab(tab) {
  state.evalTab = tab;
  saveState();
  render();
}

function openScorecardForApp(appId) {
  state.selectedScoringAppId = appId;
  state.evalTab = 'scorecard';
  saveState();
  render();
}

function updateScorePreview() {
  const fields = [['s-inn', 25], ['s-fea', 25], ['s-cos', 20], ['s-sca', 15], ['s-tea', 15]];
  let total = 0;
  fields.forEach(([id, max]) => {
    const val = Number(document.getElementById(id).value);
    document.getElementById(`${id}-val`).textContent = `${val} / ${max}`;
    total += val;
  });
  document.getElementById('s-total-preview').textContent = `${total} / 100`;
}

function handleScoreSubmit(e, appId) {
  e.preventDefault();
  const app = state.applications.find(a => a.id === appId);
  if (!app) return;

  const innovation = Number(document.getElementById('s-inn').value);
  const feasibility = Number(document.getElementById('s-fea').value);
  const cost = Number(document.getElementById('s-cos').value);
  const scalability = Number(document.getElementById('s-sca').value);
  const team = Number(document.getElementById('s-tea').value);
  const total = innovation + feasibility + cost + scalability + team;

  app.scores = { innovation, feasibility, cost, scalability, team, total };
  app.recommendation = document.getElementById('s-rec').value;
  app.evalFeedback = document.getElementById('s-feedback').value.trim();
  app.evaluated = true;
  if (app.stage === 'Under Evaluation') {
    app.stage = total >= 75 ? 'Shortlisted' : 'Evaluated';
  }

  addNotification(`Jury scored ${app.startupName}: ${total}/100`);
  saveState();
  triggerConfetti();
  state.evalTab = 'completed';
  render();
  showToast(`Evaluation submitted (${total}/100)`, 'success');
}

// ============================================================================
// MAIN RENDERER
// ============================================================================
function render() {
  applyTheme();
  const root = document.getElementById('app');
  if (state.route === 'loading') {
    root.innerHTML = renderRoleLoading();
    return;
  }
  if (state.route === 'login') {
    root.innerHTML = renderAuthPage('login');
    return;
  }
  if (state.route === 'register') {
    root.innerHTML = renderAuthPage('register');
    return;
  }
  if (state.route === 'gov-portal' && state.currentUser?.role === 'Government') {
    root.innerHTML = renderGovernmentPortal();
    return;
  }
  if (state.route === 'startup-portal' && state.currentUser?.role === 'Startup') {
    root.innerHTML = renderStartupPortal();
    return;
  }
  if (state.route === 'eval-portal' && state.currentUser?.role === 'Evaluator') {
    root.innerHTML = renderEvaluatorPortal();
    return;
  }
  root.innerHTML = renderHome();
}

render();
