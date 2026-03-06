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
window.openCert = function(cert) {
  const modal = document.getElementById('cert-modal');
  const img = document.getElementById('cert-image');
  const certImages = { ceh:'images/ceh.jpg', jpt:'images/jpt.jpg', cyberpeace:'images/cyberpeace.jpg', python:'images/python.jpg', c:'images/c.jpg', 'cisco-intro':'images/cisco-intro.jpg' };
  img.src = certImages[cert] || '';
  modal.style.display = 'block';
};
window.closeCert = function() { document.getElementById('cert-modal').style.display = 'none'; };

/* ─────────────────────────────────────────────
   DECODE TARGET:
   YXJjdGljX25vZGVfc2VjcmV0
───────────────────────────────────────────── */