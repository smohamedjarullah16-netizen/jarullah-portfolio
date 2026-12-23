document.addEventListener('DOMContentLoaded', () => {
  const localTimeText = document.getElementById('localTimeText');
  const localDateText = document.getElementById('localDateText');

  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12 || 12;
    localTimeText.textContent = `${hours}:${minutes}${ampm}`;

    const day = now.getDate();
    const month = now.toLocaleString('en-US', { month: 'long' });
    const year = now.getFullYear();
    localDateText.textContent = `${day} ${month}, ${year}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  const htmlEl = document.documentElement;
  const pullCordWrapper = document.getElementById('pullCordWrapper');
  const savedTheme = localStorage.getItem('jarullah_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  function toggleThemeWithPull() {
    pullCordWrapper.classList.add('pulled');
    setTimeout(() => {
      const current = htmlEl.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('jarullah_theme', next);
    }, 140);
    setTimeout(() => {
      pullCordWrapper.classList.remove('pulled');
    }, 340);
  }

  pullCordWrapper.addEventListener('click', toggleThemeWithPull);
  pullCordWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleThemeWithPull();
    }
  });

  const roles = ['Full Stack Dev', 'MERN Stack Dev', 'Data Analyst', 'Python & Cloud'];
  let roleIndex = 0;
  const flipbookStage = document.getElementById('flipbookStage');
  const flipbookCard = document.getElementById('flipbookCard');
  const flipbookRole = document.getElementById('flipbookRole');
  const flipbookCounter = document.getElementById('flipbookCounter');

  function flipToNextRole() {
    flipbookCard.classList.add('flipping');
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      flipbookRole.textContent = roles[roleIndex];
      flipbookCounter.textContent = `0${roleIndex + 1} / 0${roles.length}`;
      flipbookCard.classList.remove('flipping');
    }, 220);
  }

  let flipTimer = setInterval(flipToNextRole, 2800);
  flipbookStage.addEventListener('click', () => {
    clearInterval(flipTimer);
    flipToNextRole();
    flipTimer = setInterval(flipToNextRole, 2800);
  });
  flipbookStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipbookStage.click();
    }
  });

  const doorsData = [
    {
      id: 'fullstack',
      plaque: 'FULL STACK DEV',
      title: 'Full Stack Development',
      eyebrow: 'FROM CONCEPT TO SOLO PRODUCTION',
      color: 'blue',
      side: 'left',
      checklist: [
        'End-to-end architecture & UI/UX design',
        'Responsive React & modern frontend builds',
        'RESTful APIs with Node.js & Express',
        'Interactive maps, GPS & real-time data',
        'Solo A-to-Z deployment & optimization'
      ],
      roomEyebrow: 'WEB & FULL STACK • FEATURED BUILDS',
      projects: [
        {
          icon: '🏛️',
          category: 'SIH 2026 • 2ND PRIZE AMONG 57 TEAMS',
          title: 'GRT Heritage',
          desc: 'Conceptualized and solo-developed an Authentic City Heritage & Food Explorer. Engineered Heritage DNA cultural metrics, interactive live tourism maps with GPS routing, and AI-guided historical timelines.',
          tags: ['Solo Developer', 'Full Stack', 'Live Maps & GPS', 'AI Guides'],
          badge: '2nd Prize • SIH Internal',
          metric: '57 Teams Competed',
          sub: 'A-to-Z Solo Web Architecture'
        },
        {
          icon: '📚',
          category: 'COLLEGE PROJECT EXPO • GRT IET',
          title: 'StudyHub',
          desc: 'Centralized academic web platform built to simplify student life with structured access to previous year question papers, comprehensive notes, and presentations. Reviewed by the COO & guided by HOD Dr. Kamal N.',
          tags: ['Web Platform', 'Academic Tech', 'UI/UX', 'Team Build'],
          badge: 'Project Expo Showcase',
          metric: 'All-in-One Study Portal',
          sub: 'Notes • PYQs • Presentations'
        }
      ]
    },
    {
      id: 'mern',
      plaque: 'MERN STACK',
      title: 'MERN Stack Engineering',
      eyebrow: 'SCALABLE JAVASCRIPT APPLICATIONS',
      color: 'slate',
      side: 'right',
      checklist: [
        'MongoDB schema design & aggregation',
        'Express.js middleware & secure routing',
        'Component-driven React interfaces',
        'Node.js backend services & auth',
        'Collaborative Git & GitHub workflows'
      ],
      roomEyebrow: 'MERN STACK • COMMUNITY & APPS',
      projects: [
        {
          icon: '🚀',
          category: 'GDG ON CAMPUS • GRT IET',
          title: "MERN Stack Dev Team '26",
          desc: 'Active Team Member building scalable full-stack web applications across MongoDB, Express.js, React, and Node.js while collaborating with fellow campus developers and learning in public.',
          tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
          badge: 'GDG On Campus',
          metric: 'MERN Stack Team ’26',
          sub: 'Scalable Full-Stack Initiatives'
        },
        {
          icon: '⚡',
          category: 'FULL-STACK ARCHITECTURE',
          title: 'API & Database Systems',
          desc: 'Designing clean REST endpoints, MongoDB & SQL data models, and responsive React frontends focused on speed, maintainability, and real-world impact.',
          tags: ['REST APIs', 'MongoDB', 'SQL', 'React'],
          badge: 'Production Ready',
          metric: 'Code • Analyse • Innovate',
          sub: 'End-to-End JavaScript Stack'
        }
      ]
    },
    {
      id: 'data',
      plaque: 'DATA ANALYST',
      title: 'Data Analysis & BI',
      eyebrow: 'TURNING DATA INTO INSIGHTS',
      color: 'green',
      side: 'right',
      checklist: [
        'Data cleaning & wrangling with Python',
        'Exploratory analysis in Pandas & Jupyter',
        'Interactive Power BI dashboards',
        'SQL querying & relational modeling',
        'Actionable visual storytelling'
      ],
      roomEyebrow: 'DATA ANALYTICS • TOOLS & INSIGHTS',
      projects: [
        {
          icon: '📊',
          category: 'DATA VISUALIZATION • POWER BI',
          title: 'Business Insights Dashboards',
          desc: 'Transforming raw datasets into clean, decision-ready Power BI reports and KPI trackers using Python, Pandas, Jupyter Notebooks, and SQL.',
          tags: ['Python', 'Pandas', 'Power BI', 'Jupyter', 'SQL'],
          badge: 'Data Analytics',
          metric: 'Insights -> Impact',
          sub: 'Python • Pandas • Power BI'
        }
      ]
    },
    {
      id: 'cloud',
      plaque: 'PYTHON & CLOUD',
      title: 'Python, C++ & Cloud',
      eyebrow: 'CORE FOUNDATIONS TO CLOUD SCALE',
      color: 'orange',
      side: 'left',
      checklist: [
        'Certified Python fundamentals (Infosys)',
        'C++ core concepts & logical reasoning',
        'Cloud platform basics on AWS',
        'Machine Learning fundamentals',
        'Version control with Git & GitHub'
      ],
      roomEyebrow: 'CERTIFICATIONS & FOUNDATIONS',
      projects: [
        {
          icon: '💻',
          category: 'INTERNSHIP • THIRANEX',
          title: 'C++ Programming Internship',
          desc: 'Completed 1-month intensive C++ Programming Internship (Jun 13 – Jul 12, 2026) covering core C++ concepts, logical reasoning, and programming fundamentals. Verified ID: THX-JUN1326-278.',
          tags: ['C++', 'Problem Solving', 'Verified Certificate'],
          badge: 'THX-JUN1326-278',
          metric: 'Jun – Jul 2026',
          sub: 'Thiranex Certificate of Achievement'
        },
        {
          icon: '🐍',
          category: 'CERTIFICATION • INFOSYS SPRINGBOARD',
          title: 'Basics of Python',
          desc: 'Completed Basics of Python certification issued by Infosys Limited on June 7, 2026, building a strong foundation for backend scripting, data analysis, and ML basics.',
          tags: ['Python', 'Infosys Limited', 'AWS & ML Basics'],
          badge: 'Infosys Certified',
          metric: 'June 7, 2026',
          sub: 'verify.onwingspan.com'
        }
      ]
    }
  ];

  const doorsStage = document.getElementById('doorsStage');
  const doorsGrid = document.getElementById('doorsGrid');
  const doorDetailPanel = document.getElementById('doorDetailPanel');
  const doorDetailTitle = document.getElementById('doorDetailTitle');
  const doorDetailEyebrow = document.getElementById('doorDetailEyebrow');
  const doorChecklist = document.getElementById('doorChecklist');
  const backToDoorsBtn = document.getElementById('backToDoorsBtn');
  const doorEnterCta = document.getElementById('doorEnterCta');
  const workSubtitle = document.getElementById('workSubtitle');

  const projectShowcaseRoom = document.getElementById('projectShowcaseRoom');
  const exitRoomBtn = document.getElementById('exitRoomBtn');
  const roomTabs = document.getElementById('roomTabs');
  const roomEyebrow = document.getElementById('roomEyebrow');
  const roomTitle = document.getElementById('roomTitle');
  const projectCardsStack = document.getElementById('projectCardsStack');
  const portalOverlay = document.getElementById('portalOverlay');

  let selectedDoorId = null;

  function renderDoors() {
    doorsGrid.innerHTML = '';
    doorsData.forEach((door) => {
      const frame = document.createElement('div');
      frame.className = 'door-arch-frame';
      frame.dataset.doorId = door.id;
      frame.innerHTML = `
        <div class="door-panel" data-door-color="${door.color}" role="button" tabindex="0" aria-label="Inspect ${door.title}">
          <div class="door-plaque"><span>${door.plaque}</span></div>
          <div class="door-enter-pill">Click to enter</div>
          <div class="door-hardware">
            <div class="door-handle"></div>
            <div class="door-keyhole"></div>
          </div>
        </div>
      `;
      const panel = frame.querySelector('.door-panel');
      const handleDoorClick = () => {
        if (selectedDoorId === door.id) {
          enterDoorRoom(door.id, panel);
        } else {
          selectDoor(door.id);
        }
      };
      panel.addEventListener('click', handleDoorClick);
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleDoorClick();
        }
      });
      doorsGrid.appendChild(frame);
    });
  }

  function selectDoor(doorId) {
    const door = doorsData.find((d) => d.id === doorId);
    if (!door) return;
    selectedDoorId = doorId;
    projectShowcaseRoom.classList.remove('active');
    projectShowcaseRoom.setAttribute('aria-hidden', 'true');
    doorsStage.style.display = 'flex';
    doorsStage.classList.add('has-selection');
    doorsStage.classList.toggle('door-on-right', door.side === 'right');
    workSubtitle.textContent = 'Click the door or button to step inside.';
    document.querySelectorAll('.door-arch-frame').forEach((frame) => {
      frame.classList.toggle('hidden-door', frame.dataset.doorId !== doorId);
    });
    doorDetailTitle.textContent = door.title;
    doorDetailEyebrow.textContent = door.eyebrow;
    doorChecklist.innerHTML = door.checklist
      .map((item) => `<li><span class="check-circle">✓</span><span>${item}</span></li>`)
      .join('');
    doorDetailPanel.setAttribute('aria-hidden', 'false');
  }

  function resetDoors() {
    selectedDoorId = null;
    doorsStage.style.display = 'flex';
    doorsStage.classList.remove('has-selection', 'door-on-right');
    workSubtitle.textContent = 'Select a door to inspect the craft, then click to enter.';
    doorDetailPanel.setAttribute('aria-hidden', 'true');
    projectShowcaseRoom.classList.remove('active');
    projectShowcaseRoom.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('.door-arch-frame').forEach((frame) => {
      frame.classList.remove('hidden-door');
      const panel = frame.querySelector('.door-panel');
      if (panel) panel.classList.remove('opening');
    });
  }

  function enterDoorRoom(doorId, panelEl) {
    const door = doorsData.find((d) => d.id === doorId);
    if (!door) return;
    if (panelEl) panelEl.classList.add('opening');
    portalOverlay.classList.add('active');
    setTimeout(() => {
      doorsStage.style.display = 'none';
      renderProjectRoom(doorId);
      projectShowcaseRoom.classList.add('active');
      projectShowcaseRoom.setAttribute('aria-hidden', 'false');
      workSubtitle.textContent = 'Explore featured work & verified milestones.';
      portalOverlay.classList.remove('active');
      if (panelEl) panelEl.classList.remove('opening');
    }, 440);
  }

  function renderProjectRoom(doorId) {
    const door = doorsData.find((d) => d.id === doorId);
    if (!door) return;
    roomEyebrow.textContent = door.roomEyebrow;
    roomTitle.textContent = door.title;
    roomTabs.innerHTML = doorsData
      .map((d) => `<button class="room-tab ${d.id === doorId ? 'active' : ''}" data-room-tab="${d.id}" type="button">${d.plaque}</button>`)
      .join('');
    roomTabs.querySelectorAll('.room-tab').forEach((tab) => {
      tab.addEventListener('click', () => renderProjectRoom(tab.dataset.roomTab));
    });
    projectCardsStack.innerHTML = door.projects
      .map((proj) => `
      <article class="showcase-card">
        <div>
          <div class="showcase-app-icon">${proj.icon}</div>
          <div class="showcase-category">${proj.category}</div>
          <h4 class="showcase-title">${proj.title}</h4>
          <p class="showcase-desc">${proj.desc}</p>
          <div class="showcase-tags">${proj.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        </div>
        <div class="showcase-mockup">
          <div class="mockup-topbar"><span></span><span></span><span></span></div>
          <div class="mockup-screen">
            <span class="mockup-badge">${proj.badge}</span>
            <div>
              <div class="mockup-metric">${proj.metric}</div>
              <div class="mockup-sub">${proj.sub}</div>
            </div>
          </div>
        </div>
      </article>
    `)
      .join('');
  }

  backToDoorsBtn.addEventListener('click', resetDoors);
  exitRoomBtn.addEventListener('click', resetDoors);
  doorEnterCta.addEventListener('click', () => {
    if (!selectedDoorId) return;
    const activePanel = document.querySelector(`.door-arch-frame[data-door-id="${selectedDoorId}"] .door-panel`);
    enterDoorRoom(selectedDoorId, activePanel);
  });

  renderDoors();

  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function handleNavAction(el) {
    const targetDoor = el.dataset.doorTarget;
    if (targetDoor) selectDoor(targetDoor);
    navLinks.forEach((l) => l.classList.remove('active'));
    const matching = document.querySelector(`.nav-link[data-nav="${el.dataset.nav || el.dataset.doorTarget}"]`);
    if (matching) matching.classList.add('active');
  }

  navLinks.forEach((link) => link.addEventListener('click', () => handleNavAction(link)));
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      handleNavAction(link);
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 360);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const openVisitingCardBtn = document.getElementById('openVisitingCardBtn');
  const vcModalBackdrop = document.getElementById('vcModalBackdrop');
  const vcCloseBtn = document.getElementById('vcCloseBtn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailText = document.getElementById('copyEmailText');

  function openVcModal() {
    vcModalBackdrop.classList.add('open');
    vcModalBackdrop.setAttribute('aria-hidden', 'false');
  }
  function closeVcModal() {
    vcModalBackdrop.classList.remove('open');
    vcModalBackdrop.setAttribute('aria-hidden', 'true');
  }

  openVisitingCardBtn.addEventListener('click', openVcModal);
  vcCloseBtn.addEventListener('click', closeVcModal);
  vcModalBackdrop.addEventListener('click', (e) => {
    if (e.target === vcModalBackdrop) closeVcModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && vcModalBackdrop.classList.contains('open')) closeVcModal();
  });

  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('smohamedjarullah16@gmail.com');
      copyEmailText.textContent = 'Copied!';
      setTimeout(() => { copyEmailText.textContent = 'Copy Email'; }, 2000);
    } catch {
      copyEmailText.textContent = 'smohamedjarullah16@gmail.com';
    }
  });
});