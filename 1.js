document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Dismiss (Home Page)
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 1100);
  }

  // 2. Toast Utility
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
  }

  // 3. Live IST Telemetry Clock
  const clockEl = document.getElementById('ist-clock');
  if (clockEl) {
    const updateClock = () => {
      const ist = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      clockEl.textContent = `IST ${ist}`;
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 4. Custom Magnetic Cursor
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (dot && ring) {
    window.addEventListener('mousemove', (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    });
  }

  // 5. Typewriter Roles (Home Page)
  const twEl = document.getElementById('typewriter');
  if (twEl) {
    const roles = [
      'Data Engineer (Airflow • Azure • PySpark)',
      'Backend & REST API Architect (Node.js • MongoDB)',
      'End-to-End ML & Dual-Cloud CI/CD Builder (AWS • Azure)',
      'Competitive Programmer (C++ • Python • DSA)',
      'Class Representative • IT Dept, NIT Srinagar'
    ];
    let rIdx = 0, cIdx = 0, deleting = false;
    function typeLoop() {
      const current = roles[rIdx];
      twEl.textContent = deleting
        ? current.substring(0, cIdx--)
        : current.substring(0, cIdx++);
      let speed = deleting ? 32 : 62;
      if (!deleting && cIdx === current.length + 1) {
        speed = 1600;
        deleting = true;
      } else if (deleting && cIdx < 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        cIdx = 0;
        speed = 320;
      }
      setTimeout(typeLoop, speed);
    }
    typeLoop();
  }

  // 6. Neural Constellation Canvas (Home Page)
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const mouse = { x: null, y: null };

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 65 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: Math.random() * 2 + 1
      }));
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = '#00f5d4';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0, 245, 212, ${1 - dist / 120})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        if (mouse.x !== null) {
          const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (mDist < 150) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${1 - mDist / 150})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animateCanvas);
    }
    animateCanvas();
  }

  // 7. Live Photo Binding (1.jpeg default + File Input + Drag & Drop)
  const photoInput = document.getElementById('photo-input');
  const heroPhoto = document.getElementById('hero-photo');
  const fallback = document.getElementById('avatar-fallback');
  const dropzone = document.getElementById('portrait-dropzone');

  if (photoInput && heroPhoto && dropzone) {
    const applyPhotoFile = (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        heroPhoto.src = ev.target.result;
        heroPhoto.style.display = 'block';
        if (fallback) fallback.style.display = 'none';
        showToast('Studio portrait updated!');
      };
      reader.readAsDataURL(file);
    };
    photoInput.addEventListener('change', (e) => applyPhotoFile(e.target.files[0]));
    dropzone.addEventListener('dragover', (e) => e.preventDefault());
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      applyPhotoFile(e.dataTransfer.files[0]);
    });
  }

  // 8. Tech Arsenal Page Logic
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    const skillsData = [
      { name: 'Apache Airflow & Astro CLI', cat: 'data', pct: 92 },
      { name: 'Azure Data Factory & ADLS Gen2', cat: 'cloud', pct: 90 },
      { name: 'Azure Databricks (PySpark)', cat: 'data', pct: 91 },
      { name: 'Azure Synapse Serverless SQL', cat: 'cloud', pct: 88 },
      { name: 'Node.js & Express.js', cat: 'backend', pct: 93 },
      { name: 'MongoDB & Mongoose ODM', cat: 'backend', pct: 91 },
      { name: 'PostgreSQL & MySQL', cat: 'data', pct: 90 },
      { name: 'JWT, Helmet & OWASP Security', cat: 'backend', pct: 89 },
      { name: 'Docker & Containerization', cat: 'cloud', pct: 87 },
      { name: 'Python & C++ (DSA)', cat: 'ml', pct: 95 },
      { name: 'scikit-learn, XGBoost & CatBoost', cat: 'ml', pct: 90 },
      { name: 'AWS Elastic Beanstalk & CodePipeline', cat: 'cloud', pct: 88 }
    ];

    const renderSkills = (filter = 'all') => {
      const list = filter === 'all' ? skillsData : skillsData.filter((s) => s.cat === filter);
      skillsGrid.innerHTML = list
        .map(
          (s) => `
        <div class="skill-card">
          <div class="skill-top">
            <span>${s.name}</span>
            <span class="skill-pct">${s.pct}%</span>
          </div>
          <div class="skill-bar"><div class="skill-fill" style="width:${s.pct}%"></div></div>
        </div>`
        )
        .join('');
    };
    renderSkills();

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSkills(btn.dataset.filter);
      });
    });
  }

  // 9. Projects Page Architecture Modal
  const modal = document.getElementById('arch-modal');
  const modalContent = document.getElementById('modal-content');
  if (modal && modalContent) {
    const archDetails = {
      nasa: {
        title: 'NASA APOD Automated ETL Pipeline',
        flow: 'NASA REST API (/planetary/apod) ➔ SimpleHttpOperator ➔ @task Transform (XCom) ➔ PostgresHook ➔ PostgreSQL (apod_data)',
        subhead: 'ENGINEERING & ORCHESTRATION HIGHLIGHTS',
        points: [
          'Hybrid DAG architecture pairing SimpleHttpOperator with TaskFlow API (@task) decorators.',
          'Idempotent upserts using ON CONFLICT (date) DO NOTHING prevent duplicate ingestion on retries.',
          'Encrypted Airflow Connection management via PostgresHook eliminates hardcoded credentials.'
        ]
      },
      olist: {
        title: 'Olist E-Commerce Azure Medallion Lakehouse',
        flow: 'GitHub CSVs + MySQL + MongoDB ➔ ADF (Lookup + ForEach) ➔ ADLS Bronze ➔ Databricks PySpark ➔ Silver Parquet ➔ Synapse CETAS Gold',
        subhead: 'LAKEHOUSE & PERFORMANCE ENGINEERING',
        points: [
          'Metadata-driven JSON config file + Lookup & ForEach dynamically ingests all 9 tables without hardcoding.',
          'Microsoft Entra ID Service Principal OAuth2 authentication between Databricks and ADLS Gen2.',
          'Solved payment-to-item fan-out duplication and broadcasted MongoDB category translations.'
        ]
      },
      natours: {
        title: 'Natours Tour Booking & REST API Platform',
        flow: 'Client Request ➔ Helmet/RateLimit/Sanitize ➔ JWT Protect Middleware ➔ MVC Controller / APIFeatures ➔ MongoDB 2dsphere / Stripe Webhook',
        subhead: 'SECURITY & BACKEND ARCHITECTURE',
        points: [
          'Reusable handlerFactory closures and APIFeatures query chaining (filter, sort, limitFields, paginate).',
          'HTTP-only secure JWT cookies with password-change timestamp invalidation.',
          'Raw-body Stripe webhook signature verification ensuring reliable order creation.'
        ]
      },
      ml: {
        title: 'Student Performance Prediction — End-to-End ML & Dual-Cloud CI/CD',
        flow: 'Kaggle Data (1,000 × 8) ➔ EDA & Preprocessing ➔ ModelTrainer (7 Regressors + GridSearchCV) ➔ R² ≥ 0.6 Gate ➔ artifacts/model.pkl ➔ Flask App (AWS & Azure)',
        subhead: 'MODEL TRAINING & DUAL-CLOUD CI/CD PIPELINE',
        points: [
          '7-Stage ML Lifecycle: Problem Definition, Ingestion, Data Checks, EDA, Preprocessing, Model Training, and Best Model Selection.',
          'Evaluated Random Forest, Decision Tree, Gradient Boosting, Linear Regression, XGBRegressor, CatBoost Regressor, and AdaBoost Regressor across tuned hyperparameter grids (n_estimators, learning_rate, depth, criterion, subsample, iterations).',
          'Quality Gate & Serialization: Enforces test R² ≥ 0.6 threshold (raising CustomException(e, sys) otherwise) and saves winning estimator via save_object() to artifacts/model.pkl.',
          'AWS Elastic Beanstalk CI/CD: Configured .ebextensions/python.config (WSGIPath: application:application) wired to GitHub webhooks via AWS CodePipeline.',
          'Microsoft Azure Web App CI/CD: Continuous deployment on Python 3.8 runtime driven by auto-generated .github/workflows YAML GitHub Actions.'
        ]
      }
    };

    document.querySelectorAll('.btn-inspect').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = archDetails[btn.dataset.project];
        modalContent.innerHTML = `
          <h3>${d.title}</h3>
          <div class="modal-flow">${d.flow}</div>
          <div class="modal-subhead">${d.subhead}</div>
          <ul class="project-bullets">
            ${d.points.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        `;
        modal.classList.add('open');
      });
    });
    document.getElementById('modal-close').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // 10. Pipeline Lab Page Logic
  const stageEl = document.getElementById('pipeline-stage');
  const consoleEl = document.getElementById('sim-console');
  const runSimBtn = document.getElementById('run-sim-btn');
  if (stageEl && consoleEl && runSimBtn) {
    const simulations = {
      olist: [
        { step: '01 INGEST', title: 'ADF Lookup + ForEach', desc: 'Reading JSON config & copying 9 CSVs + SQL orders' },
        { step: '02 BRONZE', title: 'ADLS Gen2 Raw', desc: 'Immutable hierarchical landing zone partitioned by date' },
        { step: '03 SILVER', title: 'Databricks PySpark', desc: 'Deduplication, fan-out fix & MongoDB broadcast join' },
        { step: '04 GOLD', title: 'Synapse CETAS', desc: 'Materialized Parquet external tables ready for BI' }
      ],
      nasa: [
        { step: '01 TRIGGER', title: 'Astro Scheduler', desc: 'Daily @daily DAG execution inside Docker container' },
        { step: '02 EXTRACT', title: 'SimpleHttpOperator', desc: 'GET /planetary/apod payload pushed to XCom' },
        { step: '03 TRANSFORM', title: '@task Python', desc: 'Extracts date, title, explanation, url, media_type' },
        { step: '04 LOAD', title: 'PostgresHook', desc: 'INSERT ... ON CONFLICT (date) DO NOTHING' }
      ],
      ml: [
        { step: '01 INGEST & EDA', title: '1,000 × 8 Dataset', desc: 'Checking missing values, distributions & feature encoding' },
        { step: '02 BENCHMARK', title: '7 Regressors + GridSearch', desc: 'Scoring XGBoost, CatBoost, RF, GB, AdaBoost, DT & Linear' },
        { step: '03 GATE & PKL', title: 'R² ≥ 0.6 Validation', desc: 'Best model serialized to artifacts/model.pkl via save_object()' },
        { step: '04 CLOUD CI/CD', title: 'AWS EB & Azure Web App', desc: 'Deployed via CodePipeline (.ebextensions) & GitHub Actions' }
      ],
      natours: [
        { step: '01 SHIELD', title: 'OWASP Middleware', desc: 'Helmet, RateLimit, NoSQL & XSS sanitization passed' },
        { step: '02 AUTH', title: 'JWT Cookie Verify', desc: 'Token signature & passwordChangedAfter validated' },
        { step: '03 QUERY', title: 'GeoJSON 2dsphere', desc: '$geoWithin radius query executed on MongoDB Atlas' },
        { step: '04 PAY', title: 'Stripe Webhook', desc: 'Raw body signature verified -> Booking persisted' }
      ]
    };

    let currentSim = 'olist';
    const renderSimNodes = (key) => {
      stageEl.innerHTML = simulations[key]
        .map(
          (n, idx) => `
        <div class="pipe-node" id="sim-node-${idx}">
          <div class="pipe-step">${n.step}</div>
          <div class="pipe-title">${n.title}</div>
          <div class="pipe-desc">${n.desc}</div>
        </div>`
        )
        .join('');
    };
    renderSimNodes(currentSim);

    document.querySelectorAll('.lab-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.lab-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        currentSim = tab.dataset.sim;
        renderSimNodes(currentSim);
      });
    });

    runSimBtn.addEventListener('click', () => {
      const steps = simulations[currentSim];
      steps.forEach((_, idx) => {
        setTimeout(() => {
          document.querySelectorAll('.pipe-node').forEach((n) => n.classList.remove('active-node'));
          const node = document.getElementById(`sim-node-${idx}`);
          if (node) node.classList.add('active-node');
          consoleEl.innerHTML = `<span class="console-prompt">[EXECUTING ${steps[idx].step}]</span> ${steps[idx].title} — ${steps[idx].desc}`;
        }, idx * 700);
      });
    });
  }

  // 11. CLI Shell Page Logic
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');
  const termOut = document.getElementById('terminal-output');
  if (termForm && termInput && termOut) {
    const commands = {
      help: 'Available commands: whoami, location, projects, ml, skills, linkedin, contact, clear',
      whoami: 'Mohammed Adeeb — B.Tech IT Undergraduate @ NIT Srinagar (2023-2027), CR IT Dept, 98+ %ile JEE Mains Math.',
      location: 'Hometown: Banihal, District Ramban, Jammu & Kashmir | Campus: NIT Srinagar, J&K.',
      projects: '1) NASA APOD Airflow ETL  2) Olist Azure Medallion Lakehouse  3) Natours MVC API  4) Student Exam Performance ML Pipeline.',
      ml: 'Student Performance Prediction: 7 regressors tuned via GridSearchCV (XGBoost, CatBoost, RF, GB, AdaBoost, DT, Linear), R² >= 0.6 gate, deployed on AWS Elastic Beanstalk & Azure Web App.',
      skills: 'Python, C++, JavaScript, SQL, Apache Airflow, Azure (ADF, Databricks, Synapse), AWS Elastic Beanstalk, Node.js, MongoDB, PostgreSQL, Docker.',
      linkedin: 'LinkedIn: linkedin.com/in/mohammed-adeeb-nit | GitHub: github.com/AdEeB-33 | LeetCode: leetcode.com/mohammedadeeb17',
      contact: 'Direct Email: 2023nitsgr207@nitsri.ac.in | Phone: +91 77808 09123'
    };

    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = termInput.value.trim().toLowerCase();
      if (!raw) return;
      if (raw === 'clear') {
        termOut.innerHTML = '';
        termInput.value = '';
        return;
      }
      const reply = commands[raw] || `Command not found: '${raw}'. Type 'help' for valid commands.`;
      termOut.innerHTML += `<div><span class="t-prompt">adeeb@j&amp;k:~$</span> ${raw}</div><div>${reply}</div>`;
      termOut.scrollTop = termOut.scrollHeight;
      termInput.value = '';
    });
  }

  // 12. Contact Page Form Submission
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusNote = document.getElementById('form-status-note');
  if (contactForm && submitBtn && statusNote) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Transmitting to 2023nitsgr207@nitsri.ac.in...</span>';

      const payload = {
        name: document.getElementById('sender-name').value.trim(),
        email: document.getElementById('sender-email').value.trim(),
        _subject: document.getElementById('sender-subject').value.trim(),
        message: document.getElementById('sender-message').value.trim(),
        _captcha: 'false',
        _template: 'table'
      };

      try {
        const res = await fetch('https://formsubmit.co/ajax/2023nitsgr207@nitsri.ac.in', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          showToast('Message delivered to 2023nitsgr207@nitsri.ac.in!');
          statusNote.textContent = '✓ Delivered! (Check 2023nitsgr207@nitsri.ac.in once to click Activate if this is your first submission.)';
          contactForm.reset();
        } else {
          throw new Error('Relay unavailable');
        }
      } catch (err) {
        const mailto = `mailto:2023nitsgr207@nitsri.ac.in?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(`From: ${payload.name} (${payload.email})\n\n${payload.message}`)}`;
        window.location.href = mailto;
        statusNote.textContent = 'Opened your default email client addressed to 2023nitsgr207@nitsri.ac.in.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Transmit Message to 2023nitsgr207@nitsri.ac.in</span>';
      }
    });
  }

  // 13. Copy Buttons & Recruiter Summary
  document.querySelectorAll('.copy-mini').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy);
      showToast(`Copied: ${btn.dataset.copy}`);
    });
  });

  const copyPitchBtn = document.getElementById('copy-pitch-btn');
  if (copyPitchBtn) {
    copyPitchBtn.addEventListener('click', () => {
      const pitch = 'Mohammed Adeeb — B.Tech IT Undergraduate at NIT Srinagar (2023–2027) from Banihal, Ramban, J&K. Experienced in Data Engineering (Apache Airflow, Azure Data Factory, Databricks, Synapse), End-to-End ML Pipelines (AWS Elastic Beanstalk & Azure Web App CI/CD), and Backend Development (Node.js, Express, MongoDB, PostgreSQL). 98+ %ile JEE Mains Math. Contact: 2023nitsgr207@nitsri.ac.in';
      navigator.clipboard.writeText(pitch);
      showToast('Recruiter summary copied to clipboard!');
    });
  }

  // 14. Scroll Reveal & Counter Animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.querySelectorAll('.metric-num[data-target]').forEach((num) => {
            if (num.dataset.done) return;
            num.dataset.done = '1';
            const target = +num.dataset.target;
            const suffix = num.dataset.suffix || '';
            let curr = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
              curr += step;
              if (curr >= target) {
                curr = target;
                clearInterval(timer);
              }
              num.textContent = `${curr}${suffix}`;
            }, 30);
          });
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 15. 3D Card Tilt & Mobile Hamburger
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
    });
  });

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
});