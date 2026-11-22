/**
 * Interactive Developer Shell (Akkshay CLI)
 * Pure Vanilla JavaScript - Version 2.0.0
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

  // Toggle Terminal Open / Close
  function toggleTerminal(force) {
    const isOpen = terminalDrawer.classList.contains('open');
    const targetState = force !== undefined ? force : !isOpen;

    if (targetState) {
      terminalDrawer.classList.add('open');
      setTimeout(() => termInput.focus(), 150);
    } else {
      terminalDrawer.classList.remove('open');
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => toggleTerminal());
  }

  if (closeBtn) closeBtn.addEventListener('click', () => toggleTerminal(false));
  if (closeX) closeX.addEventListener('click', () => toggleTerminal(false));

  // Global Keyboard Shortcut: Ctrl + ` or F2
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key === '`') || e.key === 'F2') {
      e.preventDefault();
      toggleTerminal();
    } else if (e.key === 'Escape' && terminalDrawer.classList.contains('open')) {
      toggleTerminal(false);
    }
  });

  // CLI Commands Dictionary
  const COMMANDS = {
    help: () => `
<div class="cmd-response">
  <p><span class="term-accent">Available Commands:</span></p>
  <ul style="list-style: none; padding-left: 8px; line-height: 1.7;">
    <li><span class="term-cmd">about</span>        - Summary of Akkshay Kanna M</li>
    <li><span class="term-cmd">skills</span>       - Technical toolbelt & languages</li>
    <li><span class="term-cmd">projects</span>     - ScamShield AI & Real-Time Chat App</li>
    <li><span class="term-cmd">experience</span>   - Pinnacle Systems internship</li>
    <li><span class="term-cmd">education</span>    - MCA (AI & DS) & BCA details</li>
    <li><span class="term-cmd">match</span>        - Recruiter role capability matches</li>
    <li><span class="term-cmd">achievements</span> - Leadership, certifications & sports awards</li>
    <li><span class="term-cmd">contact</span>      - Email, LinkedIn & phone number</li>
    <li><span class="term-cmd">theme [name]</span> - Switch theme: midnight | cyberpunk | matrix | synthwave | light</li>
    <li><span class="term-cmd">sound</span>        - Toggle UI audio effects</li>
    <li><span class="term-cmd">hire</span>         - Direct jump to contact and hire me!</li>
    <li><span class="term-cmd">matrix</span>       - Run matrix easter egg</li>
    <li><span class="term-cmd">clear</span>        - Clear terminal screen</li>
  </ul>
</div>`,

    whoami: () => `visitor@portfolio - Welcome! Recruiter or fellow engineer.`,

    about: () => `
<div class="cmd-response">
  <p><strong>Akkshay Kanna M</strong></p>
  <p>MCA Student in <em>Artificial Intelligence & Data Science</em> at Amrita Vishwa Vidyapeetham (Kochi).</p>
  <p>BCA Graduate from Kongu Arts and Science College (70%).</p>
  <p>Front-End Development Intern alumni at Pinnacle Systems.</p>
  <p>Passionate about building full-stack applications, real-time communication systems, and cyber scam detection tools.</p>
</div>`,

    skills: () => `
<div class="cmd-response">
  <p><span class="term-accent">Programming:</span> Python, C, C++, JavaScript, PHP, Java, VB.NET</p>
  <p><span class="term-accent">Web & UI:</span> HTML5, CSS3, JavaScript (ES6+), React (Basics), AJAX</p>
  <p><span class="term-accent">Database & Tools:</span> MySQL, Relational SQL, VS Code, XAMPP, Git</p>
  <p><span class="term-accent">AI & Data:</span> AI fundamentals, Data Science, Machine Learning, Tesseract.js OCR</p>
  <p><span class="term-accent">CS Core:</span> OOP, DBMS, DSA, Operating Systems, Networks, App Security</p>
</div>`,

    match: () => `
<div class="cmd-response">
  <p>🎯 <span class="term-accent">Role Compatibility:</span></p>
  <p>• <strong>Front-End Developer:</strong> 98% Match (Pinnacle Systems, HTML/CSS/JS, React fundamentals)</p>
  <p>• <strong>Full-Stack Developer:</strong> 96% Match (Real-time chat, AJAX, PHP/MySQL, Auth)</p>
  <p>• <strong>AI & Python Developer:</strong> 94% Match (MCA AI & Data Science, ScamShield OCR, Springboard)</p>
  <p>• <strong>Graduate Software Engineer:</strong> 100% Match (OOP, DSA, DBMS, Placement Coordinator)</p>
</div>`,

    projects: () => `
<div class="cmd-response">
  <p><strong>1. ScamShield AI | Intelligent Online Scam Detection Platform</strong></p>
  <p>   Stack: PHP, MySQL, HTML5, CSS3, JavaScript, Tesseract.js OCR, Chart.js</p>
  <p>   Features: Rule-based threat engine, URL analysis, screenshot OCR, risk scoring meter.</p>
  <br>
  <p><strong>2. Real-Time Chat Application with Admin Panel</strong></p>
  <p>   Stack: HTML5, CSS3, JavaScript, PHP, MySQL, AJAX, PHPMailer</p>
  <p>   Features: Instant messaging without reloads, Email OTP verification, Bcrypt hashing, admin surveillance.</p>
</div>`,

    experience: () => `
<div class="cmd-response">
  <p><strong>Front-End Development Intern @ Pinnacle Systems</strong></p>
  <p>Location: Tiruppur, Tamil Nadu | Duration: Sep 2025 - Oct 2025</p>
  <p>- Engineered responsive web page layouts with semantic HTML, CSS & JavaScript.</p>
  <p>- Gained foundational React component-based engineering experience.</p>
  <p>- Enhanced front-end workflows, browser cross-compatibility, and agile team delivery.</p>
</div>`,

    education: () => `
<div class="cmd-response">
  <p>• <strong>MCA (Artificial Intelligence & Data Science)</strong> [2026 - Present]</p>
  <p>  Amrita Vishwa Vidyapeetham, Kochi Campus, Kerala</p>
  <br>
  <p>• <strong>BCA (Bachelor of Computer Applications)</strong> [2023 - 2026] - 70%</p>
  <p>  Kongu Arts and Science College, Erode, Tamil Nadu</p>
  <br>
  <p>• <strong>HSC</strong> (68.33%) & <strong>SSLC</strong> (60%)</p>
</div>`,

    achievements: () => `
<div class="cmd-response">
  <p>• <strong>Infosys Springboard:</strong> C Programming, IoT Platforms, Intro to AI</p>
  <p>• <strong>AI NextGen Summit:</strong> Workshop on Next-Gen Developer AI Tools</p>
  <p>• <strong>Campus Leadership:</strong> Placement Coordinator (SPC), Chairman of Fine Arts, NSS Member</p>
  <p>• <strong>Sports & Culture:</strong> District Winner in Throw Ball, Softball, Dance; 2nd Runner-up Shot Put</p>
</div>`,

    contact: () => `
<div class="cmd-response">
  <p>📧 Email:    <a href="mailto:nairmakkshaykanna006@gmail.com" style="color: #38bdf8;">nairmakkshaykanna006@gmail.com</a></p>
  <p>📱 Phone:    +91 99946 10185</p>
  <p>💼 LinkedIn: <a href="https://linkedin.com/in/m-akkshay-kanna" target="_blank" style="color: #38bdf8;">linkedin.com/in/m-akkshay-kanna</a></p>
  <p>📍 Location: Erode, Tamil Nadu, India</p>
</div>`,

    hire: () => {
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      }, 500);
      return `<p style="color: #34d399;">Awesome! Scrolling down to the contact section so we can connect right away! 🚀</p>`;
    },

    sound: () => {
      const soundBtn = document.getElementById('sound-toggle-btn');
      if (soundBtn) soundBtn.click();
      return `<p>Toggled UI sound effects.</p>`;
    },

    theme: (args) => {
      const valid = ['midnight', 'cyberpunk', 'matrix', 'synthwave', 'light'];
      const target = args && args[0] ? args[0].toLowerCase() : null;

      if (target && valid.includes(target)) {
        document.documentElement.setAttribute('data-theme', target);
        localStorage.setItem('akkshay_portfolio_theme', target);
        return `Aesthetic changed to: <strong>${target}</strong> ✨`;
      } else {
        const current = document.documentElement.getAttribute('data-theme') || 'midnight';
        const next = valid[(valid.indexOf(current) + 1) % valid.length];
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('akkshay_portfolio_theme', next);
        return `Switched aesthetic to: <strong>${next}</strong>. (Available: ${valid.join(', ')})`;
      }
    },

    matrix: () => {
      document.documentElement.setAttribute('data-theme', 'matrix');
      localStorage.setItem('akkshay_portfolio_theme', 'matrix');
      return `<p style="color: #22c55e; font-family: monospace;">Wake up, Neo... Follow the white rabbit. 🐇<br>[System: Matrix Theme Activated | AI Core: Active | Full-Stack Ready]</p>`;
    },

    clear: () => {
      termOutput.innerHTML = '';
      return '';
    }
  };

  // Execute Command
  function executeCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    const [cmd, ...args] = trimmed.toLowerCase().split(' ');

    // Print command line
    const commandLog = document.createElement('div');
    commandLog.className = 'term-cmd-log';
    commandLog.innerHTML = `<span class="term-prompt">visitor@akkshay:~$</span> <span class="term-entered">${trimmed}</span>`;
    termOutput.appendChild(commandLog);

    // Print result
    let responseHtml = '';
    if (COMMANDS[cmd]) {
      responseHtml = COMMANDS[cmd](args);
    } else {
      responseHtml = `<p style="color: #ef4444;">Command not found: '${trimmed}'. Type <span class="term-cmd">help</span> for available commands.</p>`;
    }

    if (cmd !== 'clear' && responseHtml) {
      const resultDiv = document.createElement('div');
      resultDiv.className = 'term-result';
      resultDiv.innerHTML = responseHtml;
      termOutput.appendChild(resultDiv);
    }

    // Scroll to bottom of terminal
    termBody.scrollTop = termBody.scrollHeight;
  }

  // Handle Input Keypress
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
