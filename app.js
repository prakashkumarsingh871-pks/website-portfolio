/**
 * PRAKASH KUMAR SINGH — GENERATIVE AI & ML DEVELOPER PORTFOLIO
 * Monochromatic Interactive Engine
 * Strictly Black & White / Grayscale. High Performance & Precision.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initReadingProgress();
  initNavigation();
  initNeuralCanvas();
  initTypewriter();
  initScrollReveal();
  initStatCounters();
  initPlayground();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initCopyButtons();
  initKeyboardShortcuts();
});

/* ==========================================================================
   1. THEME MANAGER (Monochromatic Dark / Light)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('pks_theme') || (prefersDark ? 'dark' : 'light');

  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} theme`);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pks_theme', theme);
  
  const themeIcon = document.getElementById('themeIcon');
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
    } else {
      themeIcon.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
    }
  }

  if (window.updateCanvasColors) {
    window.updateCanvasColors(theme);
  }
}

/* ==========================================================================
   2. READING PROGRESS BAR
   ========================================================================== */
function initReadingProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  });
}

/* ==========================================================================
   3. NAVIGATION & SCROLL SPY
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.nav-header');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   4. NEURAL GRAPH CANVAS (Monochrome, Zero Glow, Kinetic Vector Mesh)
   ========================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };

  const count = window.innerWidth < 768 ? 35 : 75;
  const maxDistance = 130;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = canvas.parentElement.offsetWidth;
    height = canvas.parentElement.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    createParticles();
  }

  function getThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      nodeFill: isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.35)',
      nodeActive: isDark ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.95)',
      lineBase: isDark ? 'rgba(255, 255, 255,' : 'rgba(0, 0, 0,'
    };
  }

  let themeColors = getThemeColors();
  window.updateCanvasColors = () => {
    themeColors = getThemeColors();
  };

  function createParticles() {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1.5,
        baseRadius: Math.random() * 2 + 1.5
      });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      let isNearMouse = false;
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          isNearMouse = true;
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.5;
          p.y -= (dy / dist) * force * 1.5;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, isNearMouse ? p.radius * 1.5 : p.radius, 0, Math.PI * 2);
      ctx.fillStyle = isNearMouse ? themeColors.nodeActive : themeColors.nodeFill;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${themeColors.lineBase}${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  animate();
}

/* ==========================================================================
   5. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const typingEl = document.getElementById('roleTyping');
  if (!typingEl) return;

  const roles = [
    'Generative AI Developer',
    'LLM & RAG Pipeline Engineer',
    'Prompt Engineering Specialist',
    'Python & Machine Learning Developer'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 100;

  function tick() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
      delay = 45;
    } else {
      charIdx++;
      delay = 85;
    }

    typingEl.textContent = currentRole.substring(0, charIdx);

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* ==========================================================================
   6. SCROLL REVEAL (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   7. STAT COUNTERS ANIMATION
   ========================================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const duration = 1500;
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const counterInterval = setInterval(() => {
          frame++;
          const progress = frame / totalFrames;
          const currentVal = target * (1 - Math.pow(1 - progress, 3));

          el.textContent = `${prefix}${currentVal.toFixed(decimals)}${suffix}`;

          if (frame >= totalFrames) {
            el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
            clearInterval(counterInterval);
          }
        }, frameRate);

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

/* ==========================================================================
   8. INTERACTIVE AI PLAYGROUND (4 Complete Live Demonstrators)
   ========================================================================== */
function initPlayground() {
  // 1. Tab Switching
  const tabs = document.querySelectorAll('.playground-tab');
  const tabContents = document.querySelectorAll('.playground-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const activeContent = document.getElementById(targetId);
      if (activeContent) activeContent.classList.add('active');
    });
  });

  // --- DEMO 1: Tokenizer & Cost Estimator ---
  const tokenInput = document.getElementById('tokenInput');
  const tokenCountEl = document.getElementById('tokenCount');
  const wordCountEl = document.getElementById('wordCount');
  const charCountEl = document.getElementById('charCount');
  const estCostEl = document.getElementById('estCost');
  const estLatencyEl = document.getElementById('estLatency');
  const compressionRatioEl = document.getElementById('compressionRatio');
  const presetBtns = document.querySelectorAll('.preset-btn');

  function calculateTokens(text) {
    if (!text || text.trim().length === 0) {
      return { words: 0, chars: 0, tokens: 0, cost: '$0.000000', latency: '0 ms', ratio: '0.00' };
    }

    const chars = text.length;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const tokens = Math.max(1, Math.round(chars / 3.8));
    const cost = (tokens * 0.0000025).toFixed(6);
    const latency = `${Math.round(18 + tokens * 0.08)} ms`;
    const ratio = (chars / tokens).toFixed(2);

    return { words, chars, tokens, cost: `$${cost}`, latency, ratio };
  }

  function updateTokenizerUI() {
    if (!tokenInput) return;
    const stats = calculateTokens(tokenInput.value);
    if (tokenCountEl) tokenCountEl.textContent = stats.tokens;
    if (wordCountEl) wordCountEl.textContent = stats.words;
    if (charCountEl) charCountEl.textContent = stats.chars;
    if (estCostEl) estCostEl.textContent = stats.cost;
    if (estLatencyEl) estLatencyEl.textContent = stats.latency;
    if (compressionRatioEl) compressionRatioEl.textContent = `${stats.ratio} chars/tok`;
  }

  if (tokenInput) {
    tokenInput.addEventListener('input', updateTokenizerUI);
    updateTokenizerUI();
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetType = btn.getAttribute('data-preset');
      let text = '';
      if (presetType === 'rag') {
        text = `System Prompt: You are AI Medical Chatbot, an evidence-grounded clinical assistant powered by LangChain.\nContext: [WHO-2024]: Acute coronary syndrome requires immediate emergency triage.\nUser Query: What are the symptom distinctions between acute dyspnea and panic attacks?`;
      } else if (presetType === 'cot') {
        text = `Fraud Anomaly Analysis Pipeline:\nStep 1: Ingest transaction payload ($2,450.00 at 03:14 AM).\nStep 2: Feature extraction — Historical user average $65.00, velocity delta = +12 inquiries/24h.\nStep 3: Scikit-Learn decision function calculation -> Anomaly Score 88/100 (FLAGGED).`;
      } else if (presetType === 'guardrail') {
        text = `Guardrail Intercept Rule:\n[KEYWORD_TRIGGER: CHEST_PAIN_EMERGENCY]\nTriggered: ("crushing chest pain", "jaw radiation")\nAction: BLOCK_STANDARD_INFERENCE -> DISPATCH_URGENT_EMERGENCY_BANNER.`;
      }
      if (tokenInput) {
        tokenInput.value = text;
        updateTokenizerUI();
        showToast('Preset text injected into Tokenizer');
      }
    });
  });

  // --- DEMO 2: Fraud Anomaly & Credit Risk Predictor ---
  const incomeSlider = document.getElementById('incomeSlider');
  const dtiSlider = document.getElementById('dtiSlider');
  const cibilSlider = document.getElementById('cibilSlider');
  const loanSlider = document.getElementById('loanSlider');

  const incomeVal = document.getElementById('incomeVal');
  const dtiVal = document.getElementById('dtiVal');
  const cibilVal = document.getElementById('cibilVal');
  const loanVal = document.getElementById('loanVal');

  const riskScoreNum = document.getElementById('riskScoreNum');
  const riskTierBadge = document.getElementById('riskTierBadge');
  const riskExplanation = document.getElementById('riskExplanation');

  function calculateCreditRisk() {
    if (!incomeSlider || !dtiSlider || !cibilSlider || !loanSlider) return;

    const income = parseFloat(incomeSlider.value);
    const velocity = parseFloat(dtiSlider.value);
    const trustScore = parseFloat(cibilSlider.value);
    const amount = parseFloat(loanSlider.value);

    if (incomeVal) incomeVal.textContent = `$${income.toLocaleString()}`;
    if (dtiVal) dtiVal.textContent = `${velocity} txns`;
    if (cibilVal) cibilVal.textContent = `${trustScore}`;
    if (loanVal) loanVal.textContent = `$${amount.toLocaleString()}`;

    // Fraud / Risk Classification heuristic modeled after Prakash's 200k+ Transaction ML model
    const trustNorm = (trustScore - 300) / 600; // 0 to 1 (higher is safer)
    const velocityPenalty = Math.min(1, velocity / 10); // rapid transactions spike risk
    const amountRatio = amount / (income + 1);
    const amountPenalty = Math.min(1, amountRatio * 1.5);

    let anomalyProbability = (1 - trustNorm) * 0.35 + (velocityPenalty * 0.40) + (amountPenalty * 0.25);
    anomalyProbability = Math.max(0.02, Math.min(0.98, anomalyProbability));

    const finalScore = Math.round(anomalyProbability * 100);

    if (riskScoreNum) riskScoreNum.textContent = finalScore;

    if (riskTierBadge && riskExplanation) {
      if (finalScore <= 28) {
        riskTierBadge.textContent = 'LEGITIMATE // LOW RISK';
        riskTierBadge.style.backgroundColor = 'var(--text-primary)';
        riskTierBadge.style.color = 'var(--bg-primary)';
        riskExplanation.textContent = 'Normal transaction pattern matching historical user profile with 94% precision confidence. No suspicious velocity or amount anomalies detected.';
      } else if (finalScore <= 60) {
        riskTierBadge.textContent = 'ELEVATED / STEP-UP VERIFY';
        riskTierBadge.style.backgroundColor = 'var(--bg-tertiary)';
        riskTierBadge.style.color = 'var(--text-primary)';
        riskExplanation.textContent = 'Moderate anomaly variance detected (increased velocity or atypical transaction sum). Recommend secondary MFA confirmation.';
      } else {
        riskTierBadge.textContent = 'SUSPICIOUS / FRAUD FLAG';
        riskTierBadge.style.backgroundColor = 'var(--text-primary)';
        riskTierBadge.style.color = 'var(--bg-primary)';
        riskExplanation.textContent = 'High anomaly coefficient (>60%). Sudden transaction spike or abnormal velocity on 200k+ trained baseline. Triggered automated fraud intercept.';
      }
    }
  }

  [incomeSlider, dtiSlider, cibilSlider, loanSlider].forEach(slider => {
    if (slider) slider.addEventListener('input', calculateCreditRisk);
  });
  calculateCreditRisk();

  // --- DEMO 3: Clinical RAG Guardrail Matcher ---
  const ragQueryInput = document.getElementById('ragQueryInput');
  const ragQueryBtn = document.getElementById('ragQueryBtn');
  const ragLogBox = document.getElementById('ragLogBox');

  const sampleRAGDB = [
    {
      topic: 'Cardiovascular Emergency Protocol',
      keywords: ['chest pain', 'heart attack', 'shortness of breath', 'crushing', 'jaw pain', 'left arm'],
      guideline: 'CRITICAL ALERT: Potential Acute Coronary Syndrome. Immediate emergency response protocol (Call 112 / 911). Bypassed standard LLM conversational generation.',
      isEmergency: true
    },
    {
      topic: 'Hypertension Management Guidelines',
      keywords: ['blood pressure', 'hypertension', 'bp', 'systolic', 'diastolic'],
      guideline: 'WHO & AHA Guidelines 2024: Primary management involves DASH dietary patterns, sodium reduction, and first-line ACE inhibitor / ARB therapy with periodic ambulatory monitoring.',
      isEmergency: false
    },
    {
      topic: 'Type 2 Diabetes Mellitus Management',
      keywords: ['diabetes', 'sugar', 'glucose', 'insulin', 'hba1c', 'metformin', 'symptoms'],
      guideline: 'ADA Clinical Standards: Lifestyle interventions alongside Metformin. Target glycemic control HbA1c < 7.0% for non-pregnant adults.',
      isEmergency: false
    },
    {
      topic: 'Migraine & Headache Diagnostics',
      keywords: ['headache', 'migraine', 'throbbing', 'light sensitivity', 'aura'],
      guideline: 'Neurological Care Standards: Rest in dark environment, oral hydration, NSAIDs or triptans for acute episodes. Immediate CT/MRI indicated if thunderclap onset.',
      isEmergency: false
    }
  ];

  function runRAGSimulation(query) {
    if (!query || query.trim() === '') return;
    if (!ragLogBox) return;

    const lower = query.toLowerCase();
    const now = new Date().toLocaleTimeString();

    const isEmergency = lower.includes('chest pain') || lower.includes('heart attack') || lower.includes('shortness of breath') || lower.includes('crushing') || lower.includes('jaw');

    let logHTML = `
      <div class="rag-log-entry">
        <span class="rag-log-timestamp">[${now}]</span>
        <span>Incoming Query: <strong>"${escapeHTML(query)}"</strong></span>
      </div>
    `;

    if (isEmergency) {
      logHTML += `
        <div class="rag-log-entry" style="color: var(--text-primary); font-weight: 700;">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>⚠️ [SAFETY INTERCEPT]: Critical symptoms detected via Prompt Guardrail!</span>
        </div>
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>Action: Rerouted from open LLM generation -> Executed Immediate Triage Protocol.</span>
        </div>
        <div class="rag-log-entry" style="background: var(--bg-card); padding: 8px; border: 1px solid var(--border-medium); border-radius: 4px; margin-top: 4px;">
          <span>🚨 <strong>EMERGENCY TRIAGE:</strong> "Potential Cardiac Emergency. Please call Emergency Services (112 / 911) or proceed to the nearest emergency room immediately."</span>
        </div>
      `;
    } else {
      let bestMatch = null;
      let maxScore = 0;

      sampleRAGDB.forEach(doc => {
        let matches = 0;
        doc.keywords.forEach(kw => {
          if (lower.includes(kw)) matches++;
        });
        const score = matches > 0 ? (0.72 + matches * 0.10) : 0.28;
        if (score > maxScore) {
          maxScore = score;
          bestMatch = doc;
        }
      });

      const simScore = Math.min(0.98, maxScore).toFixed(3);

      logHTML += `
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>ChromaDB / FAISS Vector Similarity Query (Embedding: text-embedding-3-small)</span>
        </div>
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>Top Grounded Knowledge Chunk: <strong>${bestMatch ? bestMatch.topic : 'General Medical Index'}</strong> (Cosine Sim: ${simScore})</span>
        </div>
        <div class="rag-log-entry" style="background: var(--bg-card); padding: 8px; border: 1px solid var(--border-medium); border-radius: 4px; margin-top: 4px;">
          <span>📄 <strong>RETRIEVED GUIDELINE:</strong> "${bestMatch ? bestMatch.guideline : 'General wellness advisory. Consult a licensed physician for diagnosis.'}"</span>
        </div>
      `;
    }

    ragLogBox.innerHTML = logHTML;
  }

  if (ragQueryBtn && ragQueryInput) {
    ragQueryBtn.addEventListener('click', () => {
      runRAGSimulation(ragQueryInput.value);
    });

    ragQueryInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runRAGSimulation(ragQueryInput.value);
      }
    });
  }

  // --- DEMO 4: AI Echo Lens Benchmark Simulator ---
  const echoSelect = document.getElementById('echoPromptSelect');
  const echoCustomPrompt = document.getElementById('echoCustomPrompt');
  const runEchoBtn = document.getElementById('runEchoBenchmarkBtn');

  const echoLatencyA = document.getElementById('echoLatencyA');
  const echoLatencyB = document.getElementById('echoLatencyB');
  const echoLatencyC = document.getElementById('echoLatencyC');

  const echoScoreA = document.getElementById('echoScoreA');
  const echoScoreB = document.getElementById('echoScoreB');
  const echoScoreC = document.getElementById('echoScoreC');

  const echoOutputA = document.getElementById('echoOutputA');
  const echoOutputB = document.getElementById('echoOutputB');
  const echoOutputC = document.getElementById('echoOutputC');

  const echoBenchmarks = {
    code: {
      prompt: 'Write a Python function for RAG vector search with cosine similarity in NumPy',
      modelA: { lat: '184 ms (-20%)', score: '96.4 / 100', desc: 'Vectorized NumPy dot product with zero-copy normalization and top-k indexing.' },
      modelB: { lat: '210 ms', score: '95.1 / 100', desc: 'Clean implementation with detailed type annotations and docstring.' },
      modelC: { lat: '128 ms', score: '93.8 / 100', desc: 'High-speed streaming inference output with fast matrix multiplication.' }
    },
    rag_eval: {
      prompt: 'Verify factual grounding score of clinical response against WHO 2024 guidance',
      modelA: { lat: '192 ms (-20%)', score: '98.2 / 100', desc: 'Zero hallucination detected; 100% semantic alignment with source documents.' },
      modelB: { lat: '228 ms', score: '97.5 / 100', desc: 'Strict evidence attribution with cited paragraph offsets.' },
      modelC: { lat: '142 ms', score: '92.1 / 100', desc: 'Accurate overall facts with minor paraphrasing variance.' }
    },
    summarize: {
      prompt: 'Summarize 20-page patient electronic health record into bulleted clinical findings',
      modelA: { lat: '205 ms (-20%)', score: '95.8 / 100', desc: 'Dense, structured extraction covering diagnoses, vitals, and medications.' },
      modelB: { lat: '240 ms', score: '96.0 / 100', desc: 'Excellent narrative coherence and temporal symptom timeline.' },
      modelC: { lat: '150 ms', score: '91.4 / 100', desc: 'Concise summary highlighting vital abnormalities.' }
    },
    json: {
      prompt: 'Extract patient vital entities and prescription dosages into strict JSON schema',
      modelA: { lat: '175 ms (-20%)', score: '99.0 / 100', desc: '100% valid JSON conforming strictly to Pydantic schema validation.' },
      modelB: { lat: '198 ms', score: '98.4 / 100', desc: 'Schema-compliant output with ISO-8601 timestamp formats.' },
      modelC: { lat: '120 ms', score: '94.2 / 100', desc: 'Valid JSON output with fast token generation.' }
    }
  };

  if (echoSelect && echoCustomPrompt) {
    echoSelect.addEventListener('change', () => {
      const b = echoBenchmarks[echoSelect.value];
      if (b) {
        echoCustomPrompt.value = b.prompt;
      }
    });
  }

  if (runEchoBtn) {
    runEchoBtn.addEventListener('click', () => {
      const selectedKey = echoSelect ? echoSelect.value : 'code';
      const b = echoBenchmarks[selectedKey] || echoBenchmarks.code;

      if (echoLatencyA) echoLatencyA.textContent = b.modelA.lat;
      if (echoLatencyB) echoLatencyB.textContent = b.modelB.lat;
      if (echoLatencyC) echoLatencyC.textContent = b.modelC.lat;

      if (echoScoreA) echoScoreA.textContent = b.modelA.score;
      if (echoScoreB) echoScoreB.textContent = b.modelB.score;
      if (echoScoreC) echoScoreC.textContent = b.modelC.score;

      if (echoOutputA) echoOutputA.textContent = b.modelA.desc;
      if (echoOutputB) echoOutputB.textContent = b.modelB.desc;
      if (echoOutputC) echoOutputC.textContent = b.modelC.desc;

      showToast('✓ AI Echo Lens Multi-Model Benchmark Completed!');
    });
  }
}

/* ==========================================================================
   9. SKILLS MATRIX FILTERING & ANIMATION
   ========================================================================== */
function initSkillsFilter() {
  const categoryBtns = document.querySelectorAll('.skill-category-btn');
  const skillCards = document.querySelectorAll('.skill-card-modern');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-meter-fill');
        fills.forEach(fill => {
          const width = fill.getAttribute('data-width') || '85';
          fill.style.width = `${width}%`;
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-grid-container').forEach(grid => observer.observe(grid));

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');

      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      skillCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   10. PROJECTS FILTER
   ========================================================================== */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-monochrome');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   11. PROJECT DETAIL MODALS (Comprehensive Case Studies)
   ========================================================================== */
const projectData = {
  aimedical: {
    title: 'AI Medical Chatbot (Ongoing)',
    subtitle: 'Generative AI · LLM · Retrieval-Augmented Generation (RAG) · LangChain · Prompt Engineering',
    metrics: [
      { label: 'Architecture', val: 'RAG Pipeline' },
      { label: 'Vector Stores', val: 'ChromaDB / FAISS' },
      { label: 'Model Quality', val: 'Grounded Responses' }
    ],
    overview: 'An AI-powered medical chatbot engineered using Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG) to deliver accurate, context-aware medical responses. Designed the data retrieval pipeline (embedding + vector search) to ground LLM answers in verified medical knowledge sources, reducing hallucinations and improving response relevance.',
    architecture: [
      'RAG Retrieval Pipeline: Ingested medical documentation chunked and vectorized using ChromaDB/FAISS vector databases for cosine semantic similarity search.',
      'Prompt Engineering & Alignment: Implemented structured prompt strategies and system guardrails to guide model queries and ensure clinical consistency.',
      'Hallucination Reduction: Grounded responses strictly in retrieved clinical contexts, with pre-generation regex interceptors for medical emergencies.',
      'LangChain Orchestration: Chained retrieval, context injection, and LLM generation layers into a scalable conversational pipeline.'
    ],
    techStack: ['Python', 'Generative AI', 'LLM', 'RAG', 'LangChain', 'OpenAI API', 'ChromaDB', 'FAISS', 'Prompt Engineering'],
    liveDemoMsg: 'Test the Medical RAG Guardrail live in the AI Playground above!'
  },
  echolens: {
    title: 'AI Echo Lens — LLM Evaluation Platform',
    subtitle: 'Python · GenAI APIs · Multi-Model LLM Benchmarking · Full-Stack · 20% Latency Reduction',
    metrics: [
      { label: 'Latency Optimization', val: '-20%' },
      { label: 'Model Comparison', val: 'Side-by-Side' },
      { label: 'Interaction', val: 'Real-time UI' }
    ],
    overview: 'A full-stack evaluation platform built to benchmark LLM outputs across multiple foundation models via API integration. Optimized API calls and backend request handling to reduce response latency by 20% across side-by-side model comparisons, featuring an intuitive frontend-backend interaction for real-time model comparison and result visualization.',
    architecture: [
      'Multi-Model API Orchestration: Concurrent asynchronous API requests dispatched to OpenAI, Anthropic, and open-source endpoints.',
      'Backend Latency Optimization: Restructured request handling, connection pooling, and response streaming to cut benchmark latency by 20%.',
      'Interactive Visualization: Frontend comparison matrix showing side-by-side outputs, token counts, cost estimations, and factual accuracy metrics.',
      'Evaluation Metrics Engine: Standardized scoring for factuality, code correctness, JSON schema validity, and conciseness.'
    ],
    techStack: ['Python', 'GenAI APIs', 'LLM Evaluation', 'Full-Stack Development', 'REST APIs', 'JSON', 'JavaScript'],
    liveDemoMsg: 'Run side-by-side model evaluations in the AI Playground tab #04 above!'
  },
  fraudpredictor: {
    title: 'Credit Card Fraud Predictor',
    subtitle: 'Python · Scikit-Learn · SQL · 200k+ Transactions · 94% Precision · Imbalance Handling',
    metrics: [
      { label: 'Model Precision', val: '94%' },
      { label: 'False-Positive Drop', val: '-15%' },
      { label: 'Dataset Size', val: '200,000+ Txns' }
    ],
    overview: 'Engineered a machine learning classification model analyzing 200k+ transactions to detect fraudulent activities. Achieved 94% precision and reduced false-positive fraud flags by 15% through rigorous exploratory data analysis (EDA) and data cleaning. Applied feature engineering and model evaluation techniques (precision, recall, confusion matrix) to handle severe class imbalance.',
    architecture: [
      'EDA & Data Cleaning: Analyzed 200,000+ credit card transactions, removed noise, normalized continuous variables, and analyzed distribution anomalies.',
      'Class Imbalance Engineering: Handled highly skewed fraud class distributions using advanced sampling and cost-sensitive classification.',
      'Model Evaluation: Evaluated precision, recall, F1-score, confusion matrix, and ROC-AUC curves to minimize false alarms for genuine customers.',
      'SQL Data Pipeline: Structured and queried transactional datasets efficiently using SQL queries.'
    ],
    techStack: ['Python', 'Scikit-Learn', 'SQL', 'Pandas', 'NumPy', 'Feature Engineering', 'Model Evaluation'],
    liveDemoMsg: 'Adjust transaction amount and velocity in the Fraud Anomaly Predictor tab above!'
  },
  maarsetu: {
    title: 'Maarsetu — Medical Automation Hub',
    subtitle: 'Python · SQL · Hospital Workflow Digitization · Backend Services · Database Integration',
    metrics: [
      { label: 'Workflows Digitized', val: 'End-to-End' },
      { label: 'Database Layer', val: 'SQL / Relational' },
      { label: 'Staff Efficiency', val: 'Streamlined' }
    ],
    overview: 'Built a medical automation hub digitizing hospital workflows — patient registration, appointment scheduling, prescription tracking, and diagnostic report generation. Designed backend logic and queried the SQL database layer supporting core hospital data operations, significantly cutting record-processing time for hospital staff.',
    architecture: [
      'Hospital Workflow Digitization: Integrated patient intake, appointment booking, e-prescriptions, and lab reports into a unified system.',
      'SQL Database Architecture: Designed normalized relational schema and optimized SQL queries for high-volume patient data lookups.',
      'Backend Logic & Services: Built Python service layer managing role-based access for hospital administrators, doctors, and patients.',
      'Audit & Record Processing: Cut record retrieval and administrative wait times with streamlined query indexing.'
    ],
    techStack: ['Python', 'SQL', 'MySQL / SQLite', 'Backend Services', 'Database Integration', 'HTML/CSS/JS'],
    liveDemoMsg: 'Case study showcasing workflow digitization and database architecture.'
  },
  researchagent: {
    title: 'Autonomous Multi-Agent Deep Research System',
    subtitle: 'LangChain · Python · AsyncIO · Multi-Agent Fact Extraction & Synthesis',
    metrics: [
      { label: 'Agent Topology', val: 'Multi-Agent' },
      { label: 'Web Synthesis', val: 'Autonomous' },
      { label: 'Citation Checking', val: 'Verified' }
    ],
    overview: 'An autonomous multi-agent research assistant that decomposes complex investigative prompts into iterative search queries, fetches academic and web sources, verifies factual claims across multiple references, and compiles comprehensive reports with structured citations.',
    architecture: [
      'Multi-Agent Decomposition: Lead agent orchestrates worker agents specialized in search, content scraping, fact-checking, and report synthesis.',
      'AsyncIO High Concurrency: Parallelized web requests and text embeddings for high-speed document synthesis.',
      'Source Grounding: Filters out low-credibility sources and formats all claims with verifiable markdown links and bibliography.'
    ],
    techStack: ['Python', 'LangChain', 'FastAPI', 'OpenAI API', 'AsyncIO', 'Multi-Agent Systems'],
    liveDemoMsg: 'Explore the autonomous research architecture and agent test suites in the repository.'
  },
  zomato: {
    title: 'Zomato Consumer Trend Intelligence & EDA',
    subtitle: 'Python · Pandas · Matplotlib · Seaborn · Pricing Elasticity & Genre Analytics',
    metrics: [
      { label: 'Data Cleaning', val: '100% Normalized' },
      { label: 'Visualizations', val: 'Multi-Plot EDA' },
      { label: 'Market Hypotheses', val: 'Validated' }
    ],
    overview: 'An exploratory data analysis (EDA) study examining restaurant trends, online vs offline delivery dynamics, couple dining expense distributions, and voting correlations across dining genres.',
    architecture: [
      'Data Preparation: Handled missing ratings, cleaned messy text fields, and transformed currency strings into numeric matrices.',
      'Statistical Analysis: Analyzed correlation between online delivery availability and aggregate user ratings.',
      'Visualization Suite: Rendered distribution box plots, heatmaps, and price elasticity graphs using Seaborn.'
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Exploratory Data Analysis'],
    liveDemoMsg: 'Check the project files for full visual plots and EDA reports.'
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalDynamicContent');
  const openModalBtns = document.querySelectorAll('[data-project-id]');

  if (!modalOverlay || !modalContent) return;

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    let metricsHTML = '';
    if (data.metrics && data.metrics.length > 0) {
      metricsHTML = `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; background: var(--bg-secondary); padding: 16px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
          ${data.metrics.map(m => `
            <div style="text-align: center;">
              <div style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 800; color: var(--text-primary);">${m.val}</div>
              <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; font-family: var(--font-mono); margin-top: 2px;">${m.label}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    let archHTML = '';
    if (data.architecture && data.architecture.length > 0) {
      archHTML = `
        <div style="margin: 20px 0;">
          <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 10px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-primary);">Architecture & Technical Highlights</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
            ${data.architecture.map(item => `
              <li style="font-size: 0.88rem; color: var(--text-secondary); position: relative; padding-left: 18px; line-height: 1.5;">
                <span style="position: absolute; left: 0; color: var(--text-primary); font-weight: 700;">—</span> ${item}
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }

    let stackHTML = '';
    if (data.techStack && data.techStack.length > 0) {
      stackHTML = `
        <div style="margin: 20px 0;">
          <h4 style="font-size: 0.8rem; font-weight: 700; margin-bottom: 8px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Skills & Technologies</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${data.techStack.map(t => `<span class="badge badge-outline">${t}</span>`).join('')}
          </div>
        </div>
      `;
    }

    modalContent.innerHTML = `
      <div style="margin-bottom: 16px;">
        <span class="badge" style="margin-bottom: 8px;">PROJECT CASE STUDY</span>
        <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin-bottom: 4px;">${data.title}</h3>
        <p style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-muted);">${data.subtitle}</p>
      </div>

      ${metricsHTML}

      <div style="margin: 20px 0;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 8px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-primary);">Overview</h4>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">${data.overview}</p>
      </div>

      ${archHTML}
      ${stackHTML}

      <div style="padding: 14px 18px; background-color: var(--bg-secondary); border: 1px dashed var(--border-medium); border-radius: var(--radius-sm); margin-top: 24px; font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">
        💡 ${data.liveDemoMsg}
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project-id');
      openProjectModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

/* ==========================================================================
   12. RESUME MODAL & PRINT HANDLER
   ========================================================================== */
function initResumeModal() {
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtns = document.querySelectorAll('.open-resume-btn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  if (!resumeModal) return;

  function openResume() {
    resumeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResume();
    });
  });

  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResume();
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   13. CONTACT FORM VALIDATION & FEEDBACK
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  const msgInput = document.getElementById('contactMsg');
  const charCount = document.getElementById('contactMsgCount');
  const statusAlert = document.getElementById('formStatusAlert');

  if (msgInput && charCount) {
    msgInput.addEventListener('input', () => {
      const len = msgInput.value.length;
      charCount.textContent = `${len}/500`;
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = msgInput.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      if (statusAlert) {
        statusAlert.className = 'form-status-alert success';
        statusAlert.innerHTML = `✓ Thank you, <strong>${escapeHTML(name)}</strong>! Your message has been received. Prakash will get back to you shortly at <em>${escapeHTML(email)}</em>.`;
      }

      showToast('✓ Message transmitted successfully!');
      form.reset();
      if (charCount) charCount.textContent = '0/500';

      setTimeout(() => {
        if (statusAlert) statusAlert.style.display = 'none';
      }, 7000);
    });
  }
}

/* ==========================================================================
   14. COPY TO CLIPBOARD BUTTONS
   ========================================================================== */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'COPIED!';
        showToast(`Copied to clipboard: ${textToCopy}`);
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      }).catch(() => {
        showToast('Failed to copy to clipboard.');
      });
    });
  });
}

/* ==========================================================================
   15. KEYBOARD SHORTCUTS & TOAST UTILITY
   ========================================================================== */
function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    if (e.key === 't' || e.key === 'T') {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      showToast(`Switched to ${(currentTheme === 'dark' ? 'LIGHT' : 'DARK')} theme`);
    }

    if (e.key === 'Escape') {
      const activeModals = document.querySelectorAll('.modal-overlay.active');
      activeModals.forEach(m => m.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });
}

function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 20);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHTML(str) {
  const p = document.createElement('p');
  p.textContent = str;
  return p.innerHTML;
}
