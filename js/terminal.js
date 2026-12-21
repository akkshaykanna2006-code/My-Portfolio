/**
 * Executive Developer Shell (Akkshay CLI)
 * Pure Vanilla JavaScript - Version 3.0.0 (Classy Edition)
 */

(function () {
  const terminalDrawer = document.getElementById('terminal-drawer');
  const toggleBtn = document.getElementById('terminal-toggle-btn');
  const closeBtn = document.getElementById('term-close-btn');
  const closeX = document.getElementById('term-close-x');
  const termInput = document.getElementById('term-input');
  const termOutput = document.getElementById('term-output');
  const termBody = document.getElementById('terminal-body');

  if (!terminalDrawer || !termInput) return;

  const commandHistory = [];
  let historyIndex = -1;

  function toggleTerminal(force) {
    const isOpen = terminalDrawer.classList.contains('open');
    const targetState = force !== undefined ? force : !isOpen;

    if (targetState) {
      terminalDrawer.classList.add('open');
      setTimeout(() => {
        termInput.focus({ preventScroll: true });
        if (termBody) termBody.scrollTop = termBody.scrollHeight;
      }, 150);
    } else {
      terminalDrawer.classList.remove('open');
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => toggleTerminal());
  }

  if (closeBtn) closeBtn.addEventListener('click', () => toggleTerminal(false));
  if (closeX) closeX.addEventListener('click', () => toggleTerminal(false));

  if (termBody) {
    termBody.addEventListener('click', (e) => {
      const clickedCmd = e.target.closest('.term-cmd');
      if (clickedCmd) {
        const cmdText = clickedCmd.textContent.trim();
        if (cmdText && COMMANDS[cmdText.toLowerCase()]) {
          executeCommand(cmdText);
          termInput.focus({ preventScroll: true });
          return;
        }
      }
      if (e.target.closest('a')) return;
      const sel = window.getSelection ? window.getSelection().toString() : '';
      if (!sel) {
        termInput.focus({ preventScroll: true });
      }
    });

    termBody.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('term-cmd')) {
        e.preventDefault();
        const cmdText = e.target.textContent.trim();
        if (cmdText && COMMANDS[cmdText.toLowerCase()]) {
          executeCommand(cmdText);
          termInput.focus({ preventScroll: true });
        }
      }
    });
  }

  // Global Keyboard Shortcut: Ctrl + ` or F2
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key === '`') || e.key === 'F2') {
      e.preventDefault();
      toggleTerminal();
    } else if (e.key === 'Escape' && terminalDrawer.classList.contains('open')) {
      toggleTerminal(false);
    }
  });

  const COMMANDS = {
    help: () => `
<div class="cmd-response">
  <p><strong style="color: var(--accent-gold);">Available Executive Commands (Click or Type):</strong></p>
  <ul style="list-style: none; padding-left: 8px; line-height: 1.8;">
    <li><span class="term-cmd">whoami</span>       - Session identity banner</li>
    <li><span class="term-cmd">about</span>        - Executive overview of Akkshay Kanna M</li>
    <li><span class="term-cmd">skills</span>       - Technical competencies & programming languages</li>
    <li><span class="term-cmd">projects</span>     - Selected works: Real-Time Chat & ScamShield AI</li>
    <li><span class="term-cmd">experience</span>   - Pinnacle Systems front-end internship</li>
    <li><span class="term-cmd">education</span>    - MCA (AI & Data Science) Amrita & BCA Kongu</li>
    <li><span class="term-cmd">match</span>        - Recruiter alignment evaluation</li>
    <li><span class="term-cmd">achievements</span> - Leadership, certifications & athletic honours</li>
    <li><span class="term-cmd">contact</span>      - Direct correspondence channels</li>
    <li><span class="term-cmd">theme</span>        - Displays signature Obsidian Black & Gold palette</li>
    <li><span class="term-cmd">sound</span>        - Toggle synthesized acoustic feedback</li>
    <li><span class="term-cmd">hire</span>         - Navigate to direct communication</li>
    <li><span class="term-cmd">clear</span>        - Clear terminal log</li>
  </ul>
</div>`,

    whoami: () => `guest@executive-portfolio - Welcome, recruiter or engineering leader.`,

    about: () => `
<div class="cmd-response">
  <p><strong>Akkshay Kanna M</strong></p>
  <p>Master of Computer Applications (AI & Data Science) · Amrita Vishwa Vidyapeetham, Kochi.</p>
  <p>Bachelor of Computer Applications (70% Merit) · Kongu Arts and Science College.</p>
  <p>Front-End Development Intern alumni · Pinnacle Systems.</p>
  <p>Specialization: Real-time messaging, asynchronous web architectures, and rule-based cyber scam detection.</p>
</div>`,

    skills: () => `
<div class="cmd-response">
  <p><strong style="color: var(--accent-gold);">Languages:</strong> Python, C, C++, JavaScript (ES6+), PHP, Java, VB.NET</p>
  <p><strong style="color: var(--accent-gold);">Web & UI:</strong> Semantic HTML5, CSS3, React (Basics), AJAX Streaming</p>
  <p><strong style="color: var(--accent-gold);">AI & Computer Vision:</strong> Machine Learning Concepts, Tesseract.js OCR, Threat Analytics</p>
  <p><strong style="color: var(--accent-gold);">Database & Security:</strong> MySQL, Prepared Statements, Bcrypt Hashing, 2FA Email OTP, XAMPP</p>
  <p><strong style="color: var(--accent-gold);">Core CS:</strong> Object-Oriented Programming, Data Structures, DBMS, Operating Systems, Networks</p>
</div>`,

    match: () => `
<div class="cmd-response">
  <p>🎯 <strong style="color: var(--accent-gold);">Recruiter Role Compatibility:</strong></p>
  <p>• <strong>Software Developer:</strong> 98% Match (Pinnacle Systems, Python, Java, Web Systems, AI)</p>
  <p>• <strong>Full-Stack Developer:</strong> 96% Match (Real-Time Chat, AJAX, PHP/MySQL, Auth)</p>
  <p>• <strong>AI & Python Developer:</strong> 94% Match (MCA AI & Data Science, ScamShield OCR, Springboard)</p>
  <p>• <strong>Graduate Software Engineer:</strong> 100% Match (OOP, DSA, DBMS, Placement Coordinator)</p>
</div>`,

    projects: () => `
<div class="cmd-response">
  <p><strong>01. Real-Time Chat Application with Administrative Panel</strong></p>
  <p>    Stack: HTML5, CSS3, JavaScript, PHP, MySQL, AJAX, PHPMailer</p>
  <p>    Highlights: Instant message streaming without reloads, 2FA email OTP, Bcrypt security.</p>
  <br>
  <p><strong>02. ScamShield AI | Intelligent Online Scam Detection Platform</strong></p>
  <p>    Stack: PHP, MySQL, JavaScript, Tesseract.js OCR, Chart.js</p>
  <p>    Highlights: Rule-based regex threat detection, screenshot text extraction, risk scoring.</p>
</div>`,

    experience: () => `
<div class="cmd-response">
  <p><strong>Front-End Development Intern @ Pinnacle Systems</strong></p>
  <p>Location: Tiruppur, Tamil Nadu | Sep 2025 to Oct 2025</p>
  <p>- Engineered responsive web page layouts with semantic HTML, CSS & JavaScript.</p>
  <p>- Implemented component-based modular structure and practical React fundamentals.</p>
  <p>- Ensured cross-browser compatibility, layout performance, and agile sprint delivery.</p>
</div>`,

    education: () => `
<div class="cmd-response">
  <p>• <strong>MCA (Artificial Intelligence & Data Science)</strong> [2026 - Present]</p>
  <p>  Amrita Vishwa Vidyapeetham, Kochi Campus, Kerala</p>
  <br>
  <p>• <strong>BCA (Bachelor of Computer Applications)</strong> [2023 - 2026] - 70% Merit</p>
  <p>  Kongu Arts and Science College, Erode, Tamil Nadu</p>
  <br>
  <p>• <strong>HSC</strong> (68.33%) & <strong>SSLC</strong> (60%)</p>
</div>`,

    achievements: () => `
<div class="cmd-response">
  <p>• <strong>Google Student Ambassador Program 2026:</strong> My 2027: Make It Happen Night (Gemini, Nano Banana & Lyria)</p>
  <p>• <strong>Infosys Springboard:</strong> C Programming, IoT Platforms, Intro to AI</p>
  <p>• <strong>AI NextGen Summit:</strong> Workshop on Next-Gen Developer AI Tools</p>
  <p>• <strong>Kerala Police Cyber Division:</strong> Cyber First Responder Awareness Programme (CLICK)</p>
  <p>• <strong>Executive Mandates:</strong> Students Placement Coordinator (SPC), Fine Arts Chairman, NSS Member</p>
  <p>• <strong>Sports & Culture:</strong> District Winner in Throw Ball, Softball, Dance; 2nd Runner-up Shot Put</p>
</div>`,

    accolades: function () {
      return COMMANDS.achievements();
    },

    contact: () => `
<div class="cmd-response">
  <p>📧 Email:    <a href="mailto:nairmakkshaykanna006@gmail.com" style="color: var(--accent-gold);">nairmakkshaykanna006@gmail.com</a></p>
  <p>📱 Telephone: +91 99946 10185</p>
  <p>💼 LinkedIn: <a href="https://linkedin.com/in/m-akkshay-kanna" target="_blank" rel="noopener noreferrer" style="color: var(--accent-gold);">linkedin.com/in/m-akkshay-kanna</a></p>
  <p>📍 Location: Erode & Kochi, India</p>
</div>`,

    hire: () => {
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      }, 400);
      return `<p style="color: var(--accent-gold);">Navigating to communication channel...</p>`;
    },

    sound: () => {
      const soundBtn = document.getElementById('sound-toggle-btn');
      if (soundBtn) soundBtn.click();
      return `<p>Toggled synthesized audio feedback.</p>`;
    },

    theme: () => {
      document.documentElement.setAttribute('data-theme', 'champagne');
      try { localStorage.setItem('akkshay_portfolio_theme', 'champagne'); } catch (e) {}
      return `Portfolio is permanently styled in the signature <strong>Champagne Noir (Obsidian Black & Metallic Gold)</strong> palette color-matched to Akkshay's portrait. ✨`;
    },

    clear: () => {
      termOutput.innerHTML = '';
      return '';
    }
  };

  function executeCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    const commandLog = document.createElement('div');
    commandLog.className = 'term-cmd-log';
    const promptSpan = document.createElement('span');
    promptSpan.className = 'term-prompt';
    promptSpan.textContent = 'guest@akkshay:~$';
    const enteredSpan = document.createElement('span');
    enteredSpan.className = 'term-entered';
    enteredSpan.textContent = ` ${trimmed}`;
    commandLog.appendChild(promptSpan);
    commandLog.appendChild(enteredSpan);
    termOutput.appendChild(commandLog);

    if (COMMANDS[cmd]) {
      const responseHtml = COMMANDS[cmd](args);
      if (cmd !== 'clear' && responseHtml) {
        const resultDiv = document.createElement('div');
        resultDiv.className = 'term-result';
        resultDiv.innerHTML = responseHtml;
        termOutput.appendChild(resultDiv);
      }
    } else {
      const resultDiv = document.createElement('div');
      resultDiv.className = 'term-result';
      const errP = document.createElement('p');
      errP.style.color = '#ef4444';
      errP.appendChild(document.createTextNode(`Command not recognized: '${trimmed}'. Type `));
      const helpSpan = document.createElement('span');
      helpSpan.className = 'term-cmd';
      helpSpan.textContent = 'help';
      errP.appendChild(helpSpan);
      errP.appendChild(document.createTextNode(' for assistance.'));
      resultDiv.appendChild(errP);
      termOutput.appendChild(resultDiv);
    }

    if (termBody) {
      requestAnimationFrame(() => {
        termBody.scrollTop = termBody.scrollHeight;
      });
    }
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = termInput.value;
      termInput.value = '';
      executeCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIndex > 0) {
        historyIndex--;
        termInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        termInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        termInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = termInput.value.trim().toLowerCase();
      if (current) {
        const matches = Object.keys(COMMANDS).filter(c => c.startsWith(current));
        if (matches.length === 1) {
          termInput.value = matches[0];
        }
      }
    }
  });

})();
