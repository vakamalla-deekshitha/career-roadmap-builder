// ============================================
// CAREER ROADMAP BUILDER - SCRIPT
// ============================================

// --- Career Path Data ---
const CAREER_PATHS = {
    frontend: {
        name: 'Frontend Developer',
        icon: '🎨',
        color: '#3b82f6',
        phases: [
            {
                name: '📘 Phase 1: Foundations',
                milestones: [
                    { title: 'Learn HTML5 Semantics', desc: 'Tags, forms, accessibility, SEO basics' },
                    { title: 'Master CSS3 & Flexbox/Grid', desc: 'Layouts, animations, responsive design' },
                    { title: 'JavaScript Fundamentals', desc: 'Variables, functions, DOM manipulation, events' },
                    { title: 'Version Control with Git', desc: 'Branching, merging, GitHub workflow' },
                    { title: 'Build 3 Static Websites', desc: 'Portfolio, landing page, blog layout' }
                ]
            },
            {
                name: '📗 Phase 2: Intermediate',
                milestones: [
                    { title: 'Learn a CSS Framework', desc: 'Bootstrap or Tailwind CSS' },
                    { title: 'Advanced JavaScript (ES6+)', desc: 'Promises, async/await, modules, classes' },
                    { title: 'React.js Fundamentals', desc: 'Components, state, props, hooks' },
                    { title: 'API Integration', desc: 'REST APIs, fetch, Axios' },
                    { title: 'Build a CRUD Application', desc: 'Todo app or notes app with React' }
                ]
            },
            {
                name: '📕 Phase 3: Advanced',
                milestones: [
                    { title: 'State Management', desc: 'Redux, Context API, or Zustand' },
                    { title: 'TypeScript', desc: 'Types, interfaces, generics' },
                    { title: 'Testing', desc: 'Jest, React Testing Library, Cypress' },
                    { title: 'Next.js / SSR', desc: 'Server-side rendering, static generation' },
                    { title: 'Performance Optimization', desc: 'Lazy loading, code splitting, lighthouse' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'Build a Full Portfolio', desc: 'Showcase 5+ projects with live demos' },
                    { title: 'Open Source Contributions', desc: 'Contribute to 2+ open source projects' },
                    { title: 'CI/CD for Frontend', desc: 'GitHub Actions, Vercel, Netlify deployment' },
                    { title: 'Technical Interviews Prep', desc: 'DSA basics, system design, behavioral' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    },
    backend: {
        name: 'Backend Developer',
        icon: '⚙️',
        color: '#10b981',
        phases: [
            {
                name: '📘 Phase 1: Foundations',
                milestones: [
                    { title: 'Learn a Backend Language', desc: 'Python, Node.js, Java, or Go' },
                    { title: 'Understand HTTP & APIs', desc: 'Methods, status codes, headers, REST' },
                    { title: 'Database Fundamentals', desc: 'SQL basics, CRUD operations, normalization' },
                    { title: 'Git & CLI Mastery', desc: 'Terminal commands, Git workflow' },
                    { title: 'Build a REST API', desc: 'Simple CRUD API with Express or Flask' }
                ]
            },
            {
                name: '📗 Phase 2: Intermediate',
                milestones: [
                    { title: 'Authentication & Authorization', desc: 'JWT, OAuth, sessions, bcrypt' },
                    { title: 'ORM & Database Design', desc: 'Prisma, Sequelize, or SQLAlchemy' },
                    { title: 'NoSQL Databases', desc: 'MongoDB, Redis for caching' },
                    { title: 'Error Handling & Logging', desc: 'Middleware, Winston, Sentry' },
                    { title: 'Build a Full-Stack App', desc: 'User auth, CRUD, deployment' }
                ]
            },
            {
                name: '📕 Phase 3: Advanced',
                milestones: [
                    { title: 'Microservices Architecture', desc: 'Service communication, API gateways' },
                    { title: 'Message Queues', desc: 'RabbitMQ, Kafka, or Bull' },
                    { title: 'Docker & Containers', desc: 'Dockerfile, docker-compose, images' },
                    { title: 'GraphQL', desc: 'Schema, resolvers, Apollo Server' },
                    { title: 'Testing & TDD', desc: 'Unit, integration, e2e testing' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'System Design', desc: 'Scalability, load balancing, caching strategies' },
                    { title: 'Cloud Deployment', desc: 'AWS/GCP/Azure basics, EC2, S3' },
                    { title: 'Monitoring & Observability', desc: 'Prometheus, Grafana, ELK stack' },
                    { title: 'Open Source & Portfolio', desc: 'Contribute and showcase backend projects' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    },
    datascience: {
        name: 'Data Science',
        icon: '📊',
        color: '#f59e0b',
        phases: [
            {
                name: '📘 Phase 1: Foundations',
                milestones: [
                    { title: 'Python Programming', desc: 'Variables, functions, OOP, file I/O' },
                    { title: 'Statistics & Probability', desc: 'Distributions, hypothesis testing, p-values' },
                    { title: 'Linear Algebra Basics', desc: 'Vectors, matrices, eigenvalues' },
                    { title: 'NumPy & Pandas', desc: 'Data manipulation, cleaning, exploration' },
                    { title: 'Data Visualization', desc: 'Matplotlib, Seaborn, Plotly' }
                ]
            },
            {
                name: '📗 Phase 2: Machine Learning',
                milestones: [
                    { title: 'Supervised Learning', desc: 'Regression, classification, decision trees' },
                    { title: 'Unsupervised Learning', desc: 'Clustering, PCA, dimensionality reduction' },
                    { title: 'Scikit-Learn Mastery', desc: 'Pipelines, model selection, cross-validation' },
                    { title: 'Feature Engineering', desc: 'Encoding, scaling, feature selection' },
                    { title: 'Build 3 ML Projects', desc: 'Prediction, classification, clustering' }
                ]
            },
            {
                name: '📕 Phase 3: Deep Learning',
                milestones: [
                    { title: 'Neural Networks Fundamentals', desc: 'Perceptrons, backpropagation, activation functions' },
                    { title: 'TensorFlow / PyTorch', desc: 'Build and train deep learning models' },
                    { title: 'NLP Basics', desc: 'Text processing, sentiment analysis, transformers' },
                    { title: 'Computer Vision', desc: 'CNNs, image classification, object detection' },
                    { title: 'Model Deployment', desc: 'Flask API, Streamlit, Docker' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'SQL & Big Data', desc: 'Complex queries, Spark basics' },
                    { title: 'MLOps', desc: 'MLflow, experiment tracking, model registry' },
                    { title: 'Kaggle Competitions', desc: 'Participate in 3+ competitions' },
                    { title: 'Build a Data Science Portfolio', desc: '5+ projects with notebooks and writeups' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    },
    devops: {
        name: 'DevOps Engineer',
        icon: '🔧',
        color: '#8b5cf6',
        phases: [
            {
                name: '📘 Phase 1: Foundations',
                milestones: [
                    { title: 'Linux Fundamentals', desc: 'Commands, file system, permissions, shell scripting' },
                    { title: 'Networking Basics', desc: 'TCP/IP, DNS, HTTP, firewalls' },
                    { title: 'Version Control (Git)', desc: 'Branching strategies, GitHub/GitLab' },
                    { title: 'Scripting Language', desc: 'Bash, Python, or PowerShell' },
                    { title: 'Cloud Basics', desc: 'AWS/GCP/Azure free tier exploration' }
                ]
            },
            {
                name: '📗 Phase 2: Containers & CI/CD',
                milestones: [
                    { title: 'Docker', desc: 'Images, containers, Dockerfile, compose' },
                    { title: 'CI/CD Pipelines', desc: 'GitHub Actions, Jenkins, GitLab CI' },
                    { title: 'Infrastructure as Code', desc: 'Terraform basics, provisioning' },
                    { title: 'Configuration Management', desc: 'Ansible or Chef basics' },
                    { title: 'Build a CI/CD Pipeline', desc: 'Automated build, test, deploy workflow' }
                ]
            },
            {
                name: '📕 Phase 3: Orchestration & Monitoring',
                milestones: [
                    { title: 'Kubernetes', desc: 'Pods, services, deployments, Helm' },
                    { title: 'Monitoring & Alerting', desc: 'Prometheus, Grafana, PagerDuty' },
                    { title: 'Logging', desc: 'ELK Stack, Fluentd, CloudWatch' },
                    { title: 'Security & Compliance', desc: 'Secrets management, scanning, RBAC' },
                    { title: 'Service Mesh', desc: 'Istio or Linkerd basics' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'Cloud Certification', desc: 'AWS Solutions Architect or equivalent' },
                    { title: 'Site Reliability Engineering', desc: 'SLOs, SLIs, error budgets, incident response' },
                    { title: 'Advanced Kubernetes', desc: 'Operators, CRDs, multi-cluster' },
                    { title: 'Portfolio & Blog', desc: 'Document projects and write technical posts' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    },
    fullstack: {
        name: 'Full Stack Developer',
        icon: '🌐',
        color: '#ec4899',
        phases: [
            {
                name: '📘 Phase 1: Frontend Foundations',
                milestones: [
                    { title: 'HTML, CSS & JavaScript', desc: 'Core web technologies mastery' },
                    { title: 'Responsive Design', desc: 'Media queries, Bootstrap/Tailwind' },
                    { title: 'React.js Basics', desc: 'Components, hooks, routing' },
                    { title: 'Build 3 Frontend Projects', desc: 'Portfolio, dashboard, landing page' },
                    { title: 'Git & GitHub', desc: 'Version control workflow' }
                ]
            },
            {
                name: '📗 Phase 2: Backend Foundations',
                milestones: [
                    { title: 'Node.js & Express', desc: 'Server setup, routing, middleware' },
                    { title: 'Database (SQL + NoSQL)', desc: 'PostgreSQL and MongoDB' },
                    { title: 'REST API Design', desc: 'CRUD operations, validation, error handling' },
                    { title: 'Authentication', desc: 'JWT, bcrypt, session management' },
                    { title: 'Build a Full-Stack CRUD App', desc: 'Frontend + Backend + Database' }
                ]
            },
            {
                name: '📕 Phase 3: Advanced',
                milestones: [
                    { title: 'TypeScript (Full Stack)', desc: 'Type safety on both ends' },
                    { title: 'Next.js', desc: 'SSR, SSG, API routes, full-stack framework' },
                    { title: 'Testing', desc: 'Frontend + backend testing strategies' },
                    { title: 'Docker Basics', desc: 'Containerize your applications' },
                    { title: 'Real-time Features', desc: 'WebSockets, Socket.io' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'Cloud Deployment', desc: 'Vercel, Railway, AWS, or DigitalOcean' },
                    { title: 'Build a SaaS Project', desc: 'Complete product with auth, payments, dashboard' },
                    { title: 'System Design Basics', desc: 'Architecture, scaling, trade-offs' },
                    { title: 'Open Source & Networking', desc: 'Contribute and build your network' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    },
    mobile: {
        name: 'Mobile Developer',
        icon: '📱',
        color: '#06b6d4',
        phases: [
            {
                name: '📘 Phase 1: Foundations',
                milestones: [
                    { title: 'Programming Fundamentals', desc: 'JavaScript/Dart/Kotlin/Swift basics' },
                    { title: 'UI/UX Principles for Mobile', desc: 'Material Design, HIG guidelines' },
                    { title: 'Choose a Framework', desc: 'React Native, Flutter, or native' },
                    { title: 'Build Your First App', desc: 'Simple counter or todo app' },
                    { title: 'Version Control', desc: 'Git basics for mobile projects' }
                ]
            },
            {
                name: '📗 Phase 2: Core Skills',
                milestones: [
                    { title: 'Navigation & Routing', desc: 'Stack, tab, drawer navigation' },
                    { title: 'State Management', desc: 'Provider, Riverpod, Redux, or MobX' },
                    { title: 'API Integration', desc: 'REST/GraphQL in mobile context' },
                    { title: 'Local Storage', desc: 'SQLite, Hive, AsyncStorage' },
                    { title: 'Build 3 Mobile Apps', desc: 'Weather, chat, e-commerce prototype' }
                ]
            },
            {
                name: '📕 Phase 3: Advanced',
                milestones: [
                    { title: 'Push Notifications', desc: 'Firebase Cloud Messaging' },
                    { title: 'Animations', desc: 'Complex transitions and micro-interactions' },
                    { title: 'Native Modules', desc: 'Camera, location, sensors integration' },
                    { title: 'Testing', desc: 'Unit, widget, integration testing' },
                    { title: 'Performance Optimization', desc: 'Profiling, lazy loading, caching' }
                ]
            },
            {
                name: '🚀 Phase 4: Professional',
                milestones: [
                    { title: 'App Store Deployment', desc: 'Google Play and Apple App Store' },
                    { title: 'CI/CD for Mobile', desc: 'Fastlane, GitHub Actions, Codemagic' },
                    { title: 'Analytics & Crash Reporting', desc: 'Firebase Analytics, Crashlytics' },
                    { title: 'Build & Publish an App', desc: 'Complete app in the store' },
                    { title: 'Land Your First Job', desc: 'Apply, interview, negotiate, start! 🎉' }
                ]
            }
        ]
    }
};

// --- Data Layer ---
const STORAGE_KEY = 'career_roadmap_data';

function getAppData() {
    const defaults = {
        selectedPath: null,
        completedMilestones: {},  // { pathId: Set of milestone keys }
        customMilestones: {}      // { pathId: [{ title, desc, phase }] }
    };
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        // Convert arrays back to Sets for completedMilestones
        if (parsed.completedMilestones) {
            Object.keys(parsed.completedMilestones).forEach(key => {
                parsed.completedMilestones[key] = new Set(parsed.completedMilestones[key]);
            });
        }
        return { ...defaults, ...parsed };
    } catch {
        return defaults;
    }
}

function saveAppData(data) {
    const serializable = { ...data };
    // Convert Sets to arrays
    if (serializable.completedMilestones) {
        const converted = {};
        Object.keys(serializable.completedMilestones).forEach(key => {
            converted[key] = Array.from(serializable.completedMilestones[key]);
        });
        serializable.completedMilestones = converted;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    renderCareerGrid();
    const data = getAppData();
    if (data.selectedPath && CAREER_PATHS[data.selectedPath]) {
        selectPath(data.selectedPath, false);
    }

    document.getElementById('milestoneForm').addEventListener('submit', addCustomMilestone);
    document.getElementById('resetBtn').addEventListener('click', resetAll);
});

// --- Career Grid ---
function renderCareerGrid() {
    const grid = document.getElementById('careerGrid');
    const data = getAppData();

    grid.innerHTML = Object.entries(CAREER_PATHS).map(([id, path]) => {
        const totalMilestones = path.phases.reduce((s, p) => s + p.milestones.length, 0);
        const isActive = data.selectedPath === id;
        return `
            <div class="col-lg-4 col-md-4 col-6">
                <div class="career-card ${isActive ? 'active' : ''}" onclick="selectPath('${id}')">
                    <span class="career-icon">${path.icon}</span>
                    <div class="career-name">${path.name}</div>
                    <div class="career-count">${totalMilestones} milestones</div>
                </div>
            </div>`;
    }).join('');
}

// --- Select Path ---
function selectPath(pathId, animate = true) {
    const data = getAppData();
    data.selectedPath = pathId;

    if (!data.completedMilestones[pathId]) {
        data.completedMilestones[pathId] = new Set();
    }
    if (!data.customMilestones[pathId]) {
        data.customMilestones[pathId] = [];
    }

    saveAppData(data);
    renderCareerGrid();
    document.getElementById('roadmapSection').classList.remove('d-none');

    const path = CAREER_PATHS[pathId];
    document.getElementById('roadmapTitle').textContent = path.name + ' Roadmap';
    document.getElementById('pathBadge').textContent = path.name;

    populatePhaseDropdown(pathId);
    renderRoadmap(pathId);
    updateProgress(pathId);

    if (animate) {
        document.getElementById('roadmapSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function populatePhaseDropdown(pathId) {
    const path = CAREER_PATHS[pathId];
    const select = document.getElementById('milestonePhase');
    select.innerHTML = '<option value="">Select Phase</option>';
    path.phases.forEach((phase, i) => {
        select.innerHTML += `<option value="${i}">${phase.name}</option>`;
    });
}

// --- Render Roadmap ---
function renderRoadmap(pathId) {
    const path = CAREER_PATHS[pathId];
    const data = getAppData();
    const completed = data.completedMilestones[pathId] || new Set();
    const custom = data.customMilestones[pathId] || [];
    const container = document.getElementById('roadmapTimeline');

    let html = '';

    path.phases.forEach((phase, phaseIdx) => {
        html += `<div class="phase-header">${phase.name}</div>`;

        phase.milestones.forEach((m, mIdx) => {
            const key = `${phaseIdx}-${mIdx}`;
            const isDone = completed.has(key);
            html += milestoneHTML(key, m.title, m.desc, isDone, false);
        });

        // Add custom milestones for this phase
        custom.filter(c => c.phase === phaseIdx).forEach(c => {
            const key = `custom-${c.id}`;
            const isDone = completed.has(key);
            html += milestoneHTML(key, c.title, c.desc, isDone, true, c.id);
        });
    });

    container.innerHTML = html;
}

function milestoneHTML(key, title, desc, isDone, isCustom, customId = null) {
    const checkIcon = isDone ? 'bi-check-circle-fill' : 'bi-circle';
    const deleteBtn = isCustom ? `<button class="milestone-delete" onclick="event.stopPropagation(); deleteCustomMilestone('${customId}')" title="Remove"><i class="bi bi-x-lg"></i></button>` : '';

    return `
        <div class="milestone-item ${isDone ? 'completed' : ''}" onclick="toggleMilestone('${key}')">
            <div class="d-flex justify-content-between align-items-center">
                <div class="flex-grow-1">
                    <div class="milestone-title">${title}</div>
                    ${desc ? `<div class="milestone-desc">${desc}</div>` : ''}
                </div>
                <div class="d-flex align-items-center gap-2">
                    ${deleteBtn}
                    <span class="milestone-check"><i class="bi ${checkIcon}"></i></span>
                </div>
            </div>
        </div>`;
}

// --- Toggle Milestone ---
function toggleMilestone(key) {
    const data = getAppData();
    const pathId = data.selectedPath;
    if (!pathId) return;

    if (!data.completedMilestones[pathId]) {
        data.completedMilestones[pathId] = new Set();
    }

    if (data.completedMilestones[pathId].has(key)) {
        data.completedMilestones[pathId].delete(key);
    } else {
        data.completedMilestones[pathId].add(key);
    }

    saveAppData(data);
    renderRoadmap(pathId);
    updateProgress(pathId);

    // Check for 100% completion
    const pct = getCompletionPct(pathId);
    if (pct === 100) {
        launchConfetti();
        showToast('🎉 Congratulations! You completed the entire roadmap!');
    }
}

// --- Custom Milestones ---
function addCustomMilestone(e) {
    e.preventDefault();
    const data = getAppData();
    const pathId = data.selectedPath;
    if (!pathId) return;

    const title = document.getElementById('milestoneName').value.trim();
    const desc = document.getElementById('milestoneDesc').value.trim();
    const phase = parseInt(document.getElementById('milestonePhase').value);

    if (!title || isNaN(phase)) return;

    if (!data.customMilestones[pathId]) {
        data.customMilestones[pathId] = [];
    }

    data.customMilestones[pathId].push({
        id: Date.now().toString(),
        title,
        desc,
        phase
    });

    saveAppData(data);
    e.target.reset();
    renderRoadmap(pathId);
    updateProgress(pathId);
    showToast('Custom milestone added!');
}

function deleteCustomMilestone(customId) {
    const data = getAppData();
    const pathId = data.selectedPath;
    if (!pathId) return;

    data.customMilestones[pathId] = (data.customMilestones[pathId] || []).filter(c => c.id !== customId);

    // Also remove from completed
    const key = `custom-${customId}`;
    if (data.completedMilestones[pathId]) {
        data.completedMilestones[pathId].delete(key);
    }

    saveAppData(data);
    renderRoadmap(pathId);
    updateProgress(pathId);
    showToast('Custom milestone removed');
}

// --- Progress ---
function getTotalMilestones(pathId) {
    const path = CAREER_PATHS[pathId];
    const data = getAppData();
    const custom = data.customMilestones[pathId] || [];
    const builtIn = path.phases.reduce((s, p) => s + p.milestones.length, 0);
    return builtIn + custom.length;
}

function getCompletionPct(pathId) {
    const data = getAppData();
    const total = getTotalMilestones(pathId);
    const completed = data.completedMilestones[pathId] ? data.completedMilestones[pathId].size : 0;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
}

function updateProgress(pathId) {
    const data = getAppData();
    const total = getTotalMilestones(pathId);
    const completed = data.completedMilestones[pathId] ? data.completedMilestones[pathId].size : 0;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById('completedCount').textContent = completed;
    document.getElementById('totalCount').textContent = total;
    document.getElementById('completionPct').textContent = pct + '%';
    document.getElementById('progressLabel').textContent = pct + '%';
    document.getElementById('masterProgressBar').style.width = pct + '%';
}

// --- Reset ---
function resetAll() {
    if (!confirm('Are you sure you want to reset all progress? This cannot be undone.')) return;
    localStorage.removeItem(STORAGE_KEY);
    document.getElementById('roadmapSection').classList.add('d-none');
    renderCareerGrid();
    showToast('All progress has been reset');
}

// --- Toast ---
function showToast(message) {
    const toastEl = document.getElementById('toast');
    document.getElementById('toastBody').textContent = message;
    const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
    toast.show();
}

// --- Confetti ---
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            vy: Math.random() * 3 + 2,
            vx: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            opacity: 1
        });
    }

    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        frame++;

        confettiPieces.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            p.rotation += p.rotationSpeed;
            if (frame > 100) p.opacity -= 0.015;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });

        if (frame < 200 && confettiPieces.some(p => p.opacity > 0)) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}
