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
          icon: 'GH', logo: 'data:image/webp;base64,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',
          category: 'SIH 2026 • 2ND PRIZE AMONG 57 TEAMS',
          title: 'GRT Heritage',
          image: 'grt-heritage.jpg',
          imageAlt: 'GRT Heritage interface',
          desc: 'Conceptualized and solo-developed an Authentic City Heritage & Food Explorer. Engineered Heritage DNA cultural metrics, interactive live tourism maps with GPS routing, and AI-guided historical timelines.',
          tags: ['Solo Developer', 'Full Stack', 'Live Maps & GPS', 'AI Guides'],
          badge: '2nd Prize • SIH Internal',
          metric: '57 Teams Competed',
          sub: 'A-to-Z Solo Web Architecture'
        },
        {
          icon: 'SH', logo: 'data:image/webp;base64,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',
          category: 'COLLEGE PROJECT EXPO • GRT IET',
          title: 'StudyHub',
          image: 'studyhub.jpg',
          imageAlt: 'StudyHub interface',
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
          icon: 'MERN', logo: 'data:image/webp;base64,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',
          category: 'GDG ON CAMPUS • GRT IET',
          title: "MERN Stack Dev Team '26",
          image: 'mern-stack.jpg',
          imageAlt: 'MERN Stack dashboard',
          desc: 'Active Team Member building scalable full-stack web applications across MongoDB, Express.js, React, and Node.js while collaborating with fellow campus developers and learning in public.',
          tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
          badge: 'GDG On Campus',
          metric: 'MERN Stack Team ’26',
          sub: 'Scalable Full-Stack Initiatives'
        },
        {
          icon: 'API', logo: 'data:image/webp;base64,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',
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
          icon: 'DATA', logo: 'data:image/webp;base64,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',
          category: 'DATA VISUALIZATION • POWER BI',
          title: 'Business Insights Dashboards',
          image: 'data-analysis.jpg',
          imageAlt: 'Data Analysis dashboard interface',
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
          icon: 'C++', logo: 'data:image/webp;base64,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',
          category: 'INTERNSHIP • THIRANEX',
          title: 'C++ Programming Internship',
          desc: 'Completed 1-month intensive C++ Programming Internship (Jun 13 – Jul 12, 2026) covering core C++ concepts, logical reasoning, and programming fundamentals. Verified ID: THX-JUN1326-278.',
          tags: ['C++', 'Problem Solving', 'Verified Certificate'],
          badge: 'THX-JUN1326-278',
          metric: 'Jun – Jul 2026',
          sub: 'Thiranex Certificate of Achievement'
        },
        {
          icon: 'PY', logo: 'data:image/webp;base64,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',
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
    selectedDoorId = doorId; document.body.classList.add('door-preview'); document.getElementById('work').scrollIntoView({behavior:'smooth'});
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

  function resetDoors() { document.body.classList.remove('room-open','door-preview');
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
      projectShowcaseRoom.classList.add('active'); document.body.classList.add('room-open'); projectShowcaseRoom.scrollIntoView({behavior:'smooth'});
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
          <div class="showcase-app-icon">${proj.logo ? `<img src="${proj.logo}" alt="${proj.title} logo" width="58" height="58" loading="eager" decoding="sync" fetchpriority="high">` : proj.icon}</div>
          <div class="showcase-category">${proj.category}</div>
          <h4 class="showcase-title">${proj.title}</h4>
          <p class="showcase-desc">${proj.desc}</p>
          <div class="showcase-tags">${proj.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        </div>
        ${proj.image ? `<figure class="showcase-photo"><img src="${proj.image}" alt="${proj.imageAlt || proj.title}" loading="eager" decoding="async" /><figcaption>${proj.badge} • ${proj.metric}</figcaption></figure>` : `<div class="showcase-mockup">
          <div class="mockup-topbar"><span></span><span></span><span></span></div>
          <div class="mockup-screen">
            <span class="mockup-badge">${proj.badge}</span>
            <div>
              <div class="mockup-metric">${proj.metric}</div>
              <div class="mockup-sub">${proj.sub}</div>
            </div>
          </div>
        </div>`}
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

  function handleNavAction(el, event) {
    if (event) event.preventDefault();
    const targetDoor = el.dataset.doorTarget;
    if (targetDoor) { resetDoors(); selectDoor(targetDoor); }
    else { resetDoors(); const id=(el.getAttribute('href')||'#home').slice(1); const t=document.getElementById(id); if(t) setTimeout(()=>t.scrollIntoView({behavior:'smooth'}),30); }
    navLinks.forEach((l) => l.classList.remove('active'));
    const matching = document.querySelector(`.nav-link[data-nav="${el.dataset.nav || el.dataset.doorTarget}"]`);
    if (matching) matching.classList.add('active');
  }

  navLinks.forEach((link) => link.addEventListener('click', (e) => handleNavAction(link,e)));
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      handleNavAction(link,e);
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