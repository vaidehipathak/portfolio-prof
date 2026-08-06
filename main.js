'use strict';

/* ─────────────────────────────────────────────────────────────
   1. BOOT SEQUENCE
───────────────────────────────────────────────────────────── */
(function initBoot() {
  const bootLog  = document.getElementById('bootLog');
  const bootBar  = document.getElementById('bootBar');
  const bootPct  = document.getElementById('bootPct');
  const bootEl   = document.getElementById('boot');
  const shellEl  = document.getElementById('shell');

  const lines = [
    { html: '[ <span class="ok">OK</span> ]&nbsp; Loading arctic core modules...', delay: 0 },
    { html: '[ <span class="ok">OK</span> ]&nbsp; Initializing ice glass renderer...', delay: 340 },
    { html: '[ <span class="ok">OK</span> ]&nbsp; Mounting frost encryption layer...', delay: 660 },
    { html: '[ <span class="warn">!!</span> ]&nbsp; Anomaly detected — scanning vectors...', delay: 1020 },
    { html: '[ <span class="ok">OK</span> ]&nbsp; Threat neutralised. Perimeter secured.', delay: 1400 },
    { html: '[ <span class="ok">OK</span> ]&nbsp; Loading portfolio modules...', delay: 1740 },
    { html: '[ <span class="ok">OK</span> ]&nbsp; All systems nominal. Welcome, Vaidehi.', delay: 2150 },
  ];

  lines.forEach((item, i) => {
    setTimeout(() => {
      const span = document.createElement('span');
      span.className = 'boot-line';
      span.innerHTML = item.html;
      bootLog.appendChild(span);
      const pct = Math.round(((i + 1) / lines.length) * 100);
      bootBar.style.width = pct + '%';
      bootPct.textContent = pct + '%';
    }, item.delay);
  });

  setTimeout(() => {
    bootEl.classList.add('fade-out');
    shellEl.classList.add('visible');
    document.body.classList.add('loaded');
    setTimeout(() => { bootEl.style.display = 'none'; }, 900);
  }, 3300);
})();

/* ─────────────────────────────────────────────────────────────
   2. SNOW PARTICLES
───────────────────────────────────────────────────────────── */
(function spawnParticles() {
  const field = document.getElementById('particles');
  if (!field) return;
  for (let i = 0; i < 52; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = (Math.random() * 2.4 + 0.4).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    const delay = (Math.random() * 20).toFixed(2);
    const dur = (Math.random() * 14 + 9).toFixed(2);
    const drift = ((Math.random() - 0.5) * 115).toFixed(0);
    const op = (Math.random() * 0.55 + 0.18).toFixed(2);
    p.style.cssText = `width:${size}px;height:${size}px;left:${left}%;top:-10px;--drift:${drift}px;animation-delay:${delay}s;animation-duration:${dur}s;opacity:${op};`;
    field.appendChild(p);
  }
})();

/* ─────────────────────────────────────────────────────────────
   3. NAVIGATION — SCROLL SPY + CLICK HIGHLIGHTING
───────────────────────────────────────────────────────────── */
(function initNav() {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.section');

  navItems.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        navItems.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  const observerOptions = { root: null, rootMargin: '-30% 0px -60% 0px', threshold: 0 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(nav => {
          nav.classList.remove('active');
          if (nav.getAttribute('href') === `#${id}`) nav.classList.add('active');
        });
      }
    });
  }, observerOptions);
  sections.forEach(section => observer.observe(section));
})();

/* ─────────────────────────────────────────────────────────────
   4. INTERACTIVE TERMINAL ENGINE (Original Logic Restored)
───────────────────────────────────────────────────────────── */
(function initTerminal() {
  const termBody = document.getElementById('termBody');
  const termInput = document.getElementById('termInput');
  if (!termBody || !termInput) return;

  const history = [];
  let histIdx = -1;
  const FLAGS = { f1: 'flag{fr0st_c0re_4ct1v4t3d}', f2: 'flag{1ce_v31n_d33p_fr33z3}', f3: 'flag{4rct1c_n0d3_0wn3d}' };

  function line(html, extraClass = '') {
    const el = document.createElement('span');
    el.className = 'term-line' + (extraClass ? ' ' + extraClass : '');
    el.innerHTML = html;
    termBody.appendChild(el);
    termBody.scrollTop = termBody.scrollHeight;
  }
  function blank() { line('&nbsp;'); }
  function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  const FILES = {
    'readme.txt': () => {
      line(`<span class="term-success">// README — VAIDEHI NODE</span>`);
      line(`<span class="term-dim">Welcome to the portfolio terminal of Vaidehi Pathak.</span>`);
      line(`<span class="term-dim">This node runs on encrypted infrastructure. For the curious: yes, there are flags here.</span>`);
      line(`<span class="term-dim">Look carefully. The ice has many layers.</span>`);
    },
    '.hidden': () => {
      line(`<span class="term-warn">// HIDDEN FILE — ACCESS LOGGED</span>`);
      line(`<span class="term-dim">Reading contents...</span>`);
      setTimeout(() => { line(`<span class="term-flag">🚩 FLAG FOUND: ${FLAGS.f2}</span>`); }, 700);
    },
    'project_1': () => {
      line(`<span class="term-success">// CCTV DEFENCE — FIELD REPORT</span>`);
      line(`<span class="term-dim">Award    : TOP 10 NATIONAL FINALIST</span>`);
      line(`<span class="term-dim">Stack    : VPN/TLS · IDS/IPS · Zero-Trust</span>`);
    },
    'project_2': () => {
      line(`<span class="term-success">// THE PHISHERS — FIELD REPORT</span>`);
      line(`<span class="term-dim">Award    : TOP 10 FINALIST (iDEA Hackathon)</span>`);
      line(`<span class="term-dim">Stack    : Python · Next.js · Django · ML</span>`);
    }
  };

  const CMDS = {
    help() {
      line(`<span class="term-cyan">// Available commands</span>`);
      line(`<div class="term-help-grid">
        <div class="term-help-row"><span class="term-help-cmd">whoami</span><span class="term-help-desc">Identity check</span></div>
        <div class="term-help-row"><span class="term-help-cmd">about</span><span class="term-help-desc">Operator profile</span></div>
        <div class="term-help-row"><span class="term-help-cmd">ls</span><span class="term-help-desc">List files</span></div>
        <div class="term-help-row"><span class="term-help-cmd">cat [file]</span><span class="term-help-desc">Read file</span></div>
        <div class="term-help-row"><span class="term-help-cmd">ping [host]</span><span class="term-help-desc">Ping simulation</span></div>
        <div class="term-help-row"><span class="term-help-cmd">decode [b64]</span><span class="term-help-desc">Base64 decode</span></div>
        <div class="term-help-row"><span class="term-help-cmd">hint</span><span class="term-help-desc">CTF hint system</span></div>
        <div class="term-help-row"><span class="term-help-cmd">clear</span><span class="term-help-desc">Wipe screen</span></div>
      </div>`);
    },
    whoami() {
      line(`<span class="term-success">visitor</span>`);
      line(`<span class="term-dim">session: encrypted | node: ARCTIC-NODE-001 | clearance: LVL-2</span>`);
      setTimeout(() => { line(`<span class="term-flag">🚩 FLAG FOUND: ${FLAGS.f1}</span>`); }, 900);
    },
    about() {
      line(`<span class="term-success">// NODE OPERATOR: VAIDEHI PATHAK</span>`);
      line(`<span class="term-dim">Role: Cyber Security student · AI/ML Enthusiast</span>`);
      line(`<span class="term-dim">Focus: Red Teaming, Phishing detection, LLM Safety</span>`);
    },
    ls() {
      line(`<span class="term-success">projects/ &nbsp; certificates/</span>`);
      line(`<span class="term-dim">readme.txt &nbsp; .hidden</span>`);
    },
    hint() {
        line(`<span class="term-success">// CTF HINT SYSTEM</span>`);
        line(`<span class="term-dim">Three flags are hidden in this terminal.</span>`);
        line(`<span class="term-dim">Hint 1: Your identity might reveal something.</span>`);
        line(`<span class="term-dim">Hint 2: The filesystem has hidden files.</span>`);
        line(`<span class="term-dim">Hint 3: Some strings need decoding (arctic_node_secret).</span>`);
    },
    clear() { termBody.innerHTML = ''; }
  };

  function cmdPing(target) {
    line(`<span class="term-dim">PING ${target || '127.0.0.1'} — 64 bytes...</span>`);
    [1, 2, 3].forEach(i => setTimeout(() => line(`<span class="term-dim">Reply from ${target || '127.0.0.1'}: time=${(Math.random()*5).toFixed(1)}ms</span>`), i*420));
  }
  function cmdDecode(b64) {
    try { 
        const d = atob(b64); line(`<span class="term-success">Decoded: ${d}</span>`);
        if(d.includes('arctic_node_secret')) setTimeout(() => line(`<span class="term-flag">🚩 FLAG FOUND: ${FLAGS.f3}</span>`), 450);
    } catch { line(`<span class="term-error">Invalid base64 string</span>`); }
  }

  termInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = termInput.value.trim(); termInput.value = '';
      if(!val) return;
      line(`<span class="term-prompt">visitor@portfolio:~$&nbsp;</span><span class="term-cmd">${escHtml(val)}</span>`);
      const parts = val.split(' '); const cmd = parts[0].toLowerCase(); const arg = parts.slice(1).join(' ');
      if (cmd === 'ping') cmdPing(arg);
      else if (cmd === 'decode') cmdDecode(arg);
      else if (cmd === 'cat') { if(FILES[arg]) FILES[arg](); else line(`<span class="term-error">cat: ${arg}: No such file</span>`); }
      else if (CMDS[cmd]) CMDS[cmd](arg);
      else line(`<span class="term-error">Command not found. Type 'help'.</span>`);
      blank();
    }
  });
})();

/* ─────────────────────────────────────────────────────────────
   5. CERTIFICATE MODAL
───────────────────────────────────────────────────────────── */
window.closeCert = function() { document.getElementById('cert-modal').style.display = 'none'; };

// Close modal when clicking outside
document.getElementById('cert-modal').addEventListener('click', function(e) {
  if (e.target === this) {
    this.style.display = 'none';
  }
});

/* ============================================================
   CYBER ASSISTANT — main.js addition
   Paste at the bottom of your existing main.js
   ============================================================ */

(function initCyberAssistant() {
  const trigger  = document.getElementById('caTrigger');
  const panel    = document.getElementById('caPanel');
  const closeBtn = document.getElementById('caClose');
  const body     = document.getElementById('caBody');
  const input    = document.getElementById('caInput');
  const chips    = document.getElementById('caChips');

  if (!trigger || !panel || !input) return;

  /* ── OPEN / CLOSE ── */
  let isOpen = false;

  function open() {
    isOpen = true;
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    trigger.style.opacity = '0.5';
    setTimeout(() => input.focus(), 320);
    if (body.children.length === 0) showWelcome();
  }

  function close() {
    isOpen = false;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    trigger.style.opacity = '1';
  }

  trigger.addEventListener('click', () => isOpen ? close() : open());
  closeBtn.addEventListener('click', close);

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) close();
  });

  /* ── QUICK CHIPS ── */
  chips.addEventListener('click', e => {
    const chip = e.target.closest('.ca-chip');
    if (!chip) return;
    run(chip.dataset.cmd);
  });

  /* ── SEND ON ENTER ── */
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = input.value.trim();
      input.value = '';
      if (val) run(val);
    }
  });

  /* ── RENDER HELPERS ── */
  function addMsg(role, text) {
    const wrap   = document.createElement('div');
    wrap.className = `ca-msg ${role}`;

    const sender = document.createElement('span');
    sender.className = 'ca-sender';
    sender.textContent = role === 'user' ? 'you' : 'assistant';

    const bubble = document.createElement('div');
    bubble.className = 'ca-bubble';
    bubble.innerHTML = text; // allows spans/links

    wrap.appendChild(sender);
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return wrap;
  }

  function showTyping() {
    const wrap   = document.createElement('div');
    wrap.className = 'ca-msg bot ca-typing';
    const sender = document.createElement('span');
    sender.className = 'ca-sender';
    sender.textContent = 'assistant';
    const bubble = document.createElement('div');
    bubble.className = 'ca-bubble';
    bubble.innerHTML = '<div class="ca-dot"></div><div class="ca-dot"></div><div class="ca-dot"></div>';
    wrap.appendChild(sender);
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return wrap;
  }

  function reply(text, delay = 520) {
    const t = showTyping();
    setTimeout(() => {
      t.remove();
      addMsg('bot', text);
    }, delay);
  }

  function showWelcome() {
    addMsg('bot',
      `<span style="color:var(--ice-cyan)">CYBER ASSISTANT ONLINE</span>\n` +
      `I know everything about Vaidehi.\n` +
      `Type a command or ask naturally.\n` +
      `Try: <span style="color:var(--ice-cyan)">help</span>`
    );
  }

  /* ── KNOWLEDGE BASE ── */
  const KB = {
  

    hi: `<span style="color:var(--ice-cyan)">Hello 👋</span>
Nice to meet you!

I'm Vaidehi's Cyber Assistant.

You can ask me about:
skills · projects · internships · research · resume

Type <span style="color:var(--ice-cyan)">help</span> to see everything I know.`,

thanks: `<span style="color:var(--ice-cyan)">You're welcome!</span>
Happy to help.

If you'd like to explore more about Vaidehi, try:
skills · projects · internships · research`,

bye: `<span style="color:var(--ice-cyan)">Goodbye 👋</span>
Thanks for visiting Vaidehi's portfolio.

Feel free to connect anytime:
LinkedIn · GitHub · Email`,

goodnight: `<span style="color:var(--ice-cyan)">Good night 🌙</span>
Hope you have a great day ahead.

If you're reviewing Vaidehi's portfolio, feel free to explore:
projects · skills · internships`,

    whoami: `<span style="color:var(--ice-cyan)">Vaidehi Pathak</span>

I’m a third-year student persuing BTech in Cybersecurity with Honours in AIML (GPA: 9.8) who enjoys understanding how systems work, breaking them down, and building them back stronger.  

My interests sit at the intersection of <span style="color:var(--ice-cyan)">Cybersecurity, AI/ML, and Development</span>. I enjoy building practical security tools, experimenting with intelligent detection systems, and exploring how machine learning can strengthen cyber defence.

I’m also <span style="color:var(--ice-cyan)">CEH v13 certified</span> and actively spend time solving CTF challenges, building security-focused projects, and researching new attack and defence techniques.

Highlights:
• Top 10 Finalist — iDEA Hackathon (Union Bank of India)  
• Top 10 Finalist — National CCTV Security Hackathon  
• Cyber Security Intern — Maharashtra Cyber

<span style="color:var(--ice-cyan)">Focus Areas</span>  
AI-driven cyber defence · red teaming · security tooling`,

    skills: `<span style="color:var(--ice-cyan)">// Skills & Technologies</span>

<span style="color:var(--ice-cyan)">Programming & Scripting Languages</span>
Java · C · Python · JavaScript · Bash

<span style="color:var(--ice-cyan)">Web Development</span>
HTML · CSS · JavaScript · Next.js · Django · PostgreSQL

<span style="color:var(--ice-cyan)">Development Tools</span>
Docker · Git · GitHub

<span style="color:var(--ice-cyan)">Cybersecurity Tools</span>
Wireshark · Nmap · Burp Suite · Metasploit · Kali Linux · TryHackMe (Top 3%)

<span style="color:var(--ice-cyan)">AI / ML Tools</span>
Google Colab · NumPy · Pandas · Matplotlib · Scikit-learn · Hugging Face

<span style="color:var(--ice-cyan)">Core Concepts</span>
Operating Systems · Networking · Ethical Hacking · Algorithms · DBMS

<span style="color:var(--ice-cyan)">CTF Specializations</span>
Reverse Engineering · OSINT · Pwn · Cryptography · Forensics

<span style="color:var(--ice-cyan)">Soft Skills</span>
Teamwork · Problem Solving · Analytical Thinking · Research · Time Management`,

    projects: `<span style="color:var(--ice-cyan)">// Projects</span>
01  CCTV Hackathon    — Cyber defence · Top 10 nationally (Consolation Prize, CyberPeace Foundation, MHA, GOI)
02  The Phishers      — AI phishing detection platform (Top 10 Finalist, iDEA Hackathon)
03  AwareX            — AI security awareness platform
04  GuardRailX        — LLM safety governance layer
05  Swiss Army Knife  — OSINT & red teaming toolkit

Type a project name for details.
e.g. <span style="color:var(--ice-cyan)">the phishers</span>`,

    internships: `<span style="color:var(--ice-cyan)">// Experience</span>

<span style="color:var(--ice-cyan)">Red Team Intern</span>
CyberAries Pvt Ltd  
FEB 2026 — PRESENT · Remote  
Offensive security operations including reconnaissance, exploitation testing, and vulnerability validation.  
Assisting in simulated attack scenarios and structured red team reporting.

<span style="color:var(--ice-cyan)">Cyber Security Intern</span>
Maharashtra Cyber  
JAN 2026 — PRESENT · On-Site  
Working on real-world cybersecurity operations and security analysis in a government cyber cell environment.

<span style="color:var(--ice-cyan)">Technical Head</span>
GDGoC — Google Developer Group On Campus, SAKEC  
SEP 2025 — PRESENT  
Leading technical initiatives, organizing development workshops, and supporting the campus developer community.

<span style="color:var(--ice-cyan)">Project Intern</span>
CyberPeace Foundation  
AUG 2025 — PRESENT · Remote  
Contributing to cybersecurity awareness and research-driven initiatives while leading structured security projects.

<span style="color:var(--ice-cyan)">Red Team Analyst (Intern)</span>
DeepCytes Cyber Labs (UK)  
JUL 2025 — DEC 2025 · Hybrid  
Performed web application VAPT, identified security weaknesses, and documented findings in professional reports.`,

    contact: `<span style="color:var(--ice-cyan)">// Contact Channels</span>
Email     vaidehipp001@gmail.com
LinkedIn  https://www.linkedin.com/in/vaidehi-pathak-b6610a28b/
GitHub    https://github.com/vaidehipathak
PGP key available on request`,

    ctf: `<span style="color:var(--ice-cyan)">// CTF & Competitions</span>
Regular CTF participant
Specialties: web exploitation · OSINT · reverse engineering
Platform: [TryHackMe(Top 3%) — https://tryhackme.com/p/pingwin1]`,

    research: `<span style="color:var(--ice-cyan)">// Research Interests</span>
- LLM safety & prompt injection defence (→ GuardRailX)
- AI-driven phishing detection (→ The Phishers)
- Red team automation & OSINT tooling (→ Swiss Army Knife)
- Deepfake & media manipulation detection (→ AwareX)
- Zero-trust architecture for IoT / CCTV infrastructure`,

    resume: `<span style="color:var(--ice-cyan)">// Resume</span>
Download: <span style="color:rgba(200,238,255,0.7)">/assets/resume.pdf</span>
Or type <span style="color:var(--ice-cyan)">internships</span> · <span style="color:var(--ice-cyan)">skills</span> · <span style="color:var(--ice-cyan)">projects</span>
to explore interactively.`,

    coffee: `<span style="color:var(--ice-cyan)">☕ Coffee detected.</span>

Cybersecurity research running at full power.

System status:
Recon modules: active
Threat analysis: running
Productivity: boosted`,

    sudo: `<span style="color:var(--ice-cyan)">Access denied.</span>

Nice try though.

Unauthorized intrusion attempts against NASA are logged.

Returning to safe mode...`,

    help: `<span style="color:var(--ice-cyan)">// Available Commands</span>
whoami       → identity card
skills       → full tech stack
projects     → all projects
internships  → work experience
research     → research areas
ctf          → CTF & competitions
contact      → contact channels
resume       → download resume

Or ask naturally:
"what projects did you build?"
"how do i contact you?"`,

    /* ── PROJECT DETAIL PAGES ── */
    'the phishers': `<span style="color:var(--ice-cyan)">// The Phishers</span>
AI-powered phishing detection & response platform.

- URL classification using ML models
- Visual inspection & static analysis
- Risk scoring & verdict generation
- Automated takedown email workflows
- Centralised investigation dashboard

Stack: Python · Django · ML · PostgreSQL · REST API`,

    'swiss army knife': `<span style="color:var(--ice-cyan)">// Swiss Army Knife</span>
Modular OSINT & red teaming toolkit.

- Information gathering & recon modules
- CTF utility suite
- Network scanning integration
- Extensible plug-in architecture

Stack: Python · Django · Nmap · OSINT APIs`,

    awarex: `<span style="color:var(--ice-cyan)">// AwareX</span>
AI awareness & security education platform.

- Interactive AI risk analysis modules
- Deepfake & media manipulation awareness
- Privacy & AI misuse detection concepts
- Built for students, educators, general users

Stack: React · Vite · Django · Node.js · AI · PostgreSQL`,

    guardrailx: `<span style="color:var(--ice-cyan)">// GuardRailX</span>
Modular AI governance layer for LLMs.

Risk vectors monitored:
  Prompt injection · PII leakage
  Toxicity · Bias · Misinformation

Actions: ALLOW / SANITIZE / BLOCK
Trust Dashboard: jailbreak rate · compliance coverage

Stack: Python · FastAPI · LLM APIs · Policy Engine`,

    'cctv': `<span style="color:var(--ice-cyan)">// CCTV Hackathon (D-Code Unit)</span>
Top 12 Finalist — CyberPeace Foundation Hackathon 2.0
Selected from 750+ teams · National Finale, New Delhi

Implemented:
  VPN/TLS comm · IDS/IPS · RBAC
  Secure firmware · Zero-Trust architecture
  Threat intelligence integration
  Mock attack simulations`,
  };

  /* ── NATURAL LANGUAGE MAPPINGS ── */
  const NL_MAP = [
    { patterns: ['hi','hello','hey','heyy','yo','sup'], key: 'hi' },
    { patterns: ['thanks','thank you','thx','ty'], key: 'thanks' },
    { patterns: ['bye','goodbye','see you','cya'], key: 'bye' },
    { patterns: ['good night','gn'], key: 'goodnight' },
    { patterns: ['coffee','caffeine','espresso','latte'], key: 'coffee' },
    { patterns: ['sudo hack nasa','hack nasa','nasa hack','sudo'], key: 'sudo' },
    { patterns: ['who are you', 'who is vaidehi', 'tell me about', 'about yourself', 'introduce'], key: 'whoami' },
    { patterns: ['skill', 'tech', 'language', 'framework', 'stack', 'know', 'tools', 'work with'], key: 'skills' },
    { patterns: ['project', 'built', 'made', 'created', 'work', 'portfolio'], key: 'projects' },
    { patterns: ['intern', 'experience', 'job', 'work history', 'employment', 'deepcytes', 'maharashtra'], key: 'internships' },
    { patterns: ['contact', 'reach', 'email', 'linkedin', 'hire', 'connect', 'message'], key: 'contact' },
    { patterns: ['ctf', 'hackathon', 'competition', 'capture the flag', 'challenge'], key: 'ctf' },
    { patterns: ['research', 'interest', 'study', 'topic', 'working on'], key: 'research' },
    { patterns: ['resume', 'cv', 'download'], key: 'resume' },
    { patterns: ['phisher', 'phishing'], key: 'the phishers' },
    { patterns: ['swiss', 'osint', 'knife', 'red team tool'], key: 'swiss army knife' },
    { patterns: ['awarex', 'aware', 'awareness', 'education'], key: 'awarex' },
    { patterns: ['guardrail', 'llm', 'ai safety', 'governance'], key: 'guardrailx' },
    { patterns: ['cctv', 'surveillance', 'hackathon', 'cyber defence', 'dcode', 'd-code'], key: 'cctv' },
  ];

  /* ── COMMAND RUNNER ── */
  function run(raw) {
    const text = raw.trim();
    if (!text) return;

    addMsg('user', text);

    const lower = text.toLowerCase();

    // 1. Direct command match
    if (KB[lower]) { reply(KB[lower]); return; }

    // 2. Natural language match
    for (const rule of NL_MAP) {
      if (rule.patterns.some(p => lower.includes(p))) {
        reply(KB[rule.key]);
        return;
      }
    }

    // 3. Fallback
    reply(
      `Command not recognised: <span style="color:rgba(220,100,100,0.7)">${escHtml(text)}</span>\n` +
      `Type <span style="color:var(--ice-cyan)">help</span> to see what I know.`
    );
  }

  function escHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // Make function globally accessible
  window.openCert = function(cert) {
    console.log('openCert called with:', cert);
    const certs = {
      security: "certs/compTIA Security+.pdf",
      ceh: "certs/ECC-CEH-Certificate.pdf",
      jpt: "certs/thm_jr_pentester.pdf",
      fe: "certs/fe_rank1_award.jpg",
      python: "certs/python_spoken_tut.pdf",
      java: "certs/java_infosys.pdf",
      kjsse: "certs/KJSSE_CTF_3.0_cert.pdf"
    };

    const filePath = certs[cert];
    console.log('File path:', filePath);
    if (!filePath) {
      console.log('No file path found for:', cert);
      return;
    }

    // Check if it's an image file
    if (filePath.toLowerCase().endsWith('.jpg') || filePath.toLowerCase().endsWith('.jpeg') || filePath.toLowerCase().endsWith('.png')) {
      // Show image in modal
      console.log('Opening image in modal');
      const modal = document.getElementById('cert-modal');
      const img = document.getElementById('cert-image');
      img.src = filePath;
      modal.style.display = 'block';
    } else {
      // Open PDF in new tab
      console.log('Opening PDF in new tab');
      window.open(filePath, "_blank");
    }
  };

})();

/* ─────────────────────────────────────────────
   DECODE TARGET:
   YXJjdGljX25vZGVfc2VjcmV0
───────────────────────────────────────────── */