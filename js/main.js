/**
 * Main Application Logic for Akkshay Kanna M Portfolio
 * Pure Vanilla JavaScript (ES6+) - Enhanced with 6 Aesthetic Themes,
 * Command Palette (Ctrl+K), Preset Scam Tests, Typing Indicator, Web Audio & Confetti.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ===================================================================
  // 1. DYNAMIC YEAR
  // ===================================================================
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ===================================================================
  // 2. SYNTHESIZED UI SOUND EFFECTS (WEB AUDIO API - ZERO EXTERNAL FILES)
  // ===================================================================
  let audioCtx = null;
  let isSoundEnabled = localStorage.getItem('akkshay_portfolio_sound') !== 'false';

  const soundToggleBtn = document.getElementById('sound-toggle-btn');

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playUiSound(type = 'blip') {
    if (!isSoundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'blip') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  function updateSoundButton() {
    if (!soundToggleBtn) return;
    const icon = soundToggleBtn.querySelector('i');
    if (isSoundEnabled) {
      icon.className = 'fa-solid fa-volume-high';
      soundToggleBtn.classList.remove('sound-off');
      soundToggleBtn.title = 'Sound FX: Enabled (Click to Mute)';
    } else {
      icon.className = 'fa-solid fa-volume-xmark';
      soundToggleBtn.classList.add('sound-off');
      soundToggleBtn.title = 'Sound FX: Muted (Click to Enable)';
    }
  }

  if (soundToggleBtn) {
    updateSoundButton();
    soundToggleBtn.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      localStorage.setItem('akkshay_portfolio_sound', isSoundEnabled);
      updateSoundButton();
      if (isSoundEnabled) {
        playUiSound('chime');
        showToast('UI Sound Effects: ON 🔊');
      } else {
        showToast('UI Sound Effects: Muted 🔇');
      }
    });
  }

  // Bind sound to elements with .sound-btn
  document.querySelectorAll('.sound-btn, .btn, .nav-link, .skill-tab, .role-pill, .cmd-pill').forEach(el => {
    el.addEventListener('click', () => playUiSound('pop'));
  });

  // ===================================================================
  // 3. MULTI-THEME SELECTOR (6 CURATED AESTHETICS + DOCK)
  // ===================================================================
  const themeMenuBtn = document.getElementById('theme-menu-btn');
  const themeDropdown = document.getElementById('theme-dropdown');
  const themeOptions = document.querySelectorAll('.theme-opt');
  const dockThemeButtons = document.querySelectorAll('.dock-theme-btn');
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem('akkshay_portfolio_theme') || 'midnight';
  applyTheme(savedTheme);

  function applyTheme(themeName) {
    htmlRoot.setAttribute('data-theme', themeName);
    localStorage.setItem('akkshay_portfolio_theme', themeName);

    themeOptions.forEach(opt => {
      if (opt.getAttribute('data-theme') === themeName) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    dockThemeButtons.forEach(btn => {
      if (btn.getAttribute('data-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  if (themeMenuBtn && themeDropdown) {
    themeMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeDropdown.classList.toggle('open');
      playUiSound('blip');
    });

    document.addEventListener('click', () => {
      themeDropdown.classList.remove('open');
    });

    themeDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    themeOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        const selected = opt.getAttribute('data-theme');
        applyTheme(selected);
        themeDropdown.classList.remove('open');
        playUiSound('chime');
        showToast(`Theme aesthetic: ${opt.querySelector('span:last-child').textContent} ✨`);
      });
    });
  }

  dockThemeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-theme');
      applyTheme(selected);
      playUiSound('chime');
      showToast(`Aesthetic style updated ✨`);
    });
  });

  // ===================================================================
  // 4. COMMAND PALETTE (CTRL+K / CMD+K SPOTLIGHT SEARCH)
  // ===================================================================
  const cmdPaletteModal = document.getElementById('cmd-palette-modal');
  const cmdPaletteBtn = document.getElementById('cmd-palette-btn');
  const cmdSearchInput = document.getElementById('cmd-search-input');
  const cmdItems = document.querySelectorAll('.cmd-item');

  function openCmdPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.add('open');
    if (cmdSearchInput) {
      cmdSearchInput.value = '';
      setTimeout(() => cmdSearchInput.focus(), 100);
    }
    filterCmdItems('');
    playUiSound('chime');
  }

  function closeCmdPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.remove('open');
  }

  if (cmdPaletteBtn) {
    cmdPaletteBtn.addEventListener('click', openCmdPalette);
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPaletteModal && cmdPaletteModal.classList.contains('open')) {
        closeCmdPalette();
      } else {
        openCmdPalette();
      }
    } else if (e.key === 'Escape' && cmdPaletteModal && cmdPaletteModal.classList.contains('open')) {
      closeCmdPalette();
    }
  });

  if (cmdPaletteModal) {
    cmdPaletteModal.addEventListener('click', (e) => {
      if (e.target === cmdPaletteModal) closeCmdPalette();
    });
  }

  function filterCmdItems(query) {
    const q = query.toLowerCase().trim();
    cmdItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (!q || text.includes(q)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  if (cmdSearchInput) {
    cmdSearchInput.addEventListener('input', (e) => {
      filterCmdItems(e.target.value);
    });
  }

  cmdItems.forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      const target = item.getAttribute('data-target');

      closeCmdPalette();

      if (action === 'goto' && target) {
        const sec = document.querySelector(target);
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'resume') {
        window.open('resume.html', '_blank');
      } else if (action === 'terminal') {
        const termBtn = document.getElementById('terminal-toggle-btn');
        if (termBtn) termBtn.click();
      } else if (action === 'copy-email') {
        navigator.clipboard.writeText('nairmakkshaykanna006@gmail.com');
        showToast('Copied email to clipboard!');
        playUiSound('success');
      } else if (action === 'confetti') {
        launchConfetti();
        playUiSound('success');
      }
    });
  });

  // ===================================================================
  // 5. READING SCROLL PROGRESS BAR
  // ===================================================================
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && progressBar) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${progress}%`;
    }
  });

  // ===================================================================
  // 6. INTERACTIVE MOUSE SPOTLIGHT ON CARDS
  // ===================================================================
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ===================================================================
  // 7. 3D TILT EFFECT FOR PROFILE CARD
  // ===================================================================
  const tiltCard = document.getElementById('profile-card');
  if (tiltCard && window.innerWidth > 768) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / rect.height) * 12;
      const rotateY = (x / rect.width) * 12;
      tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  // ===================================================================
  // 8. MOBILE MENU TOGGLE
  // ===================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const isOpen = navLinks.classList.contains('mobile-open');
      mobileMenuBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      playUiSound('blip');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        if (mobileMenuBtn) {
          mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
        }
      });
    });
  }

  // ===================================================================
  // 9. TYPEWRITER EFFECT
  // ===================================================================
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    'MCA in AI & Data Science Student',
    'Aspiring Software Developer',
    'Front-End & Web App Builder',
    'Real-Time Systems & AI Enthusiast'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 85;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // ===================================================================
  // 10. RECRUITER ROLE MATCH INTERACTIVE WIDGET
  // ===================================================================
  const rolePills = document.querySelectorAll('.role-pill');
  const matchPercent = document.getElementById('match-percent');
  const matchTitle = document.getElementById('match-title');
  const matchText = document.getElementById('match-text');
  const matchSkillsTags = document.getElementById('match-skills-tags');

  const ROLE_DATA = {
    frontend: {
      percent: "98%",
      title: "Front-End Developer Role",
      desc: "Direct internship experience at Pinnacle Systems crafting responsive web pages in semantic HTML5, CSS3, and modern JavaScript (ES6+). Sound foundational grasp of React components, state hierarchies, CSS Grid/Flexbox, cross-browser compatibility, and client-side performance.",
      skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React (Basics)", "AJAX", "Responsive Layouts", "UI/UX Best Practices"]
    },
    fullstack: {
      percent: "96%",
      title: "Full-Stack Web Developer Role",
      desc: "Proven track record engineering complete full-stack web platforms: Real-Time Chat System with AJAX message streaming, OTP verification, and administrative monitoring; paired with relational MySQL database modeling, secure PHP endpoints, and input sanitization.",
      skills: ["JavaScript", "PHP", "MySQL & Relational SQL", "AJAX", "Authentication & OTP", "App Security", "XAMPP"]
    },
    ai: {
      percent: "94%",
      title: "AI & Python Developer Role",
      desc: "Pursuing MCA with deep specialization in Artificial Intelligence & Data Science at Amrita Vishwa Vidyapeetham. Built ScamShield AI featuring rule-based heuristic scoring and OCR screenshot text extraction via Tesseract.js. Certified by Infosys Springboard in AI and IoT.",
      skills: ["Python", "Machine Learning Concepts", "Tesseract.js OCR", "Threat Classification", "Data Analysis", "Infosys Springboard AI"]
    },
    entry: {
      percent: "100%",
      title: "Graduate Software Engineer Role",
      desc: "Comprehensive Computer Science foundation covering Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks. Demonstrated high-EQ leadership as Placement Coordinator and Fine Arts Chairman.",
      skills: ["OOP & DSA", "DBMS & SQL", "C / C++", "Python & Java", "Placement Coordinator (SPC)", "Problem Solving"]
    }
  };

  rolePills.forEach(pill => {
    pill.addEventListener('click', () => {
      rolePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const roleKey = pill.getAttribute('data-role');
      const data = ROLE_DATA[roleKey];
      if (!data) return;

      playUiSound('chime');

      matchPercent.textContent = data.percent;
      matchTitle.textContent = data.title;
      matchText.textContent = data.desc;
      matchSkillsTags.innerHTML = data.skills.map(s => `<span class="badge badge-accent">${s}</span>`).join(' ');
    });
  });

  // ===================================================================
  // 11. SKILLS FILTERING TABS
  // ===================================================================
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      skillCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ===================================================================
  // 12. SCAMSHIELD AI INTERACTIVE RISK ENGINE & 1-CLICK PRESETS
  // ===================================================================
  const scamInput = document.getElementById('scam-test-input');
  const scamBtn = document.getElementById('scam-analyze-btn');
  const riskBadge = document.getElementById('risk-score-badge');
  const riskExplanation = document.getElementById('risk-explanation');
  const presetButtons = document.querySelectorAll('.preset-btn');

  const PRESETS = {
    phish: "URGENT: Your bank account is locked! Click http://secure-verify-alert.com/login now to prevent permanent suspension",
    job: "Congratulations! You have been selected for Amazon Work From Home. Daily salary 5000 INR. Send registration fee to activate account immediately.",
    safe: "Hi Akkshay, please review the latest front-end pull request on GitHub when you get a moment. Looking forward to our sprint sync."
  };

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetKey = btn.getAttribute('data-preset');
      if (PRESETS[presetKey] && scamInput) {
        scamInput.value = PRESETS[presetKey];
        scamBtn.click();
      }
    });
  });

  function evaluateScamRisk(text) {
    if (!text || text.trim() === '') {
      return { score: 10, level: 'low', label: 'LOW RISK (10%)', reason: 'No suspicious keywords or malicious patterns detected.' };
    }

    const lower = text.toLowerCase();
    let score = 5;
    const triggers = [];

    const urgentWords = ['urgent', 'immediately', 'alert', 'action required', 'warning', 'locked', 'suspended', 'limited time'];
    const financialWords = ['bank account', 'credit card', 'lottery', 'prize', 'inr', 'cash prize', '5000', 'salary', 'fee', 'claim now', 'refund', 'crypto'];
    const credentialWords = ['password', 'otp', 'pin', 'verify now', 'click here', 'login now', 'credentials', 'registration fee'];
    const urlPattern = /(https?:\/\/[^\s]+|bit\.ly|tinyurl|secure-verify|claim-prize|\.xyz|\.top)/i;

    urgentWords.forEach(w => {
      if (lower.includes(w)) {
        score += 18;
        triggers.push(`Urgency cue "${w}"`);
      }
    });

    financialWords.forEach(w => {
      if (lower.includes(w)) {
        score += 20;
        triggers.push(`Financial/reward cue "${w}"`);
      }
    });

    credentialWords.forEach(w => {
      if (lower.includes(w)) {
        score += 25;
        triggers.push(`Credential/fee request "${w}"`);
      }
    });

    if (urlPattern.test(lower)) {
      score += 28;
      triggers.push('External link / deceptive URL scheme');
    }

    score = Math.min(score, 99);

    if (score >= 65) {
      return {
        score,
        level: 'high',
        label: `HIGH RISK (${score}%)`,
        reason: `Potential Scam/Phishing flagged: ${triggers.slice(0, 3).join(', ')}.`
      };
    } else if (score >= 35) {
      return {
        score,
        level: 'medium',
        label: `MODERATE RISK (${score}%)`,
        reason: `Caution advised: ${triggers.join(', ') || 'Unusual phrasing patterns'}.`
      };
    } else {
      return {
        score,
        level: 'low',
        label: `SAFE / LOW RISK (${score}%)`,
        reason: 'Looks normal! No deceptive links or high-risk phishing markers identified.'
      };
    }
  }

  if (scamBtn && scamInput) {
    scamBtn.addEventListener('click', () => {
      const evaluation = evaluateScamRisk(scamInput.value);
      riskBadge.className = `risk-badge ${evaluation.level}`;
      riskBadge.textContent = evaluation.label;
      riskExplanation.textContent = evaluation.reason;
      playUiSound(evaluation.level === 'high' ? 'blip' : 'success');
    });

    scamInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') scamBtn.click();
    });
  }

  // ===================================================================
  // 13. REAL-TIME CHAT SIMULATOR WITH TYPING INDICATOR
  // ===================================================================
  const chatInput = document.getElementById('chat-sim-input');
  const chatSendBtn = document.getElementById('chat-sim-send');
  const chatBox = document.getElementById('chat-messages-box');
  const typingIndicator = document.getElementById('typing-indicator');

  const botResponses = [
    "Messages are processed with protected SQL queries and instant AJAX synchronization!",
    "The admin dashboard monitors active sessions, user reactions, and system audit logs.",
    "Session validation ensures protected endpoints with zero CSRF vulnerabilities.",
    "Thanks for testing out this real-time component! Feel free to explore the full stack details."
  ];
  let botIndex = 0;

  function appendChatMessage(text, isOutgoing) {
    if (!chatBox) return;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${isOutgoing ? 'outgoing' : 'incoming'}`;
    
    if (!isOutgoing) {
      bubble.innerHTML = `<span class="sender-name">Akkshay Kanna:</span> ${text}`;
    } else {
      bubble.textContent = text;
    }

    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function handleChatSend() {
    if (!chatInput) return;
    const msg = chatInput.value.trim();
    if (!msg) return;

    appendChatMessage(msg, true);
    chatInput.value = '';
    playUiSound('pop');

    if (typingIndicator) typingIndicator.classList.remove('hidden');

    setTimeout(() => {
      if (typingIndicator) typingIndicator.classList.add('hidden');
      const reply = botResponses[botIndex % botResponses.length];
      botIndex++;
      appendChatMessage(reply, false);
      playUiSound('blip');
    }, 700);
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', handleChatSend);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleChatSend();
    });
  }

  // ===================================================================
  // 14. PROJECT DETAILS MODAL
  // ===================================================================
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBody = document.getElementById('modal-body-content');
  const modalTriggers = document.querySelectorAll('.modal-trigger');

  const PROJECT_DETAILS = {
    scamshield: {
      title: "ScamShield AI | Intelligent Online Scam Detection Platform",
      badge: "AI & Cyber Safety Platform",
      overview: "ScamShield AI is an end-to-end cyber safety platform engineered to safeguard users against fraudulent job offers, phishing websites, scam text messages, and malicious social engineering schemes.",
      architecture: [
        "<strong>Threat Detection Engine:</strong> Employs multi-tier keyword categorization, regex pattern recognition, and URL heuristic scoring to generate an automated risk score.",
        "<strong>OCR Extraction Pipeline:</strong> Integrates Tesseract.js directly to extract textual information from screenshots of messages, payment alerts, and emails.",
        "<strong>Data Security:</strong> Formulated using prepared statements in PHP/MySQL to prevent SQL injection, with administrative audit logging and session isolation.",
        "<strong>Analytics & Dashboard:</strong> Powered by Chart.js to visualize scam volume, categorized incident trends, and risk distribution across users."
      ],
      stack: ["PHP", "MySQL", "JavaScript ES6+", "HTML5", "CSS3", "Tesseract.js OCR", "Chart.js", "Apache / XAMPP"],
      deliverables: "Delivered as a responsive web platform with threat assessment sandbox and comprehensive administrative surveillance dashboard."
    },
    'chat-app': {
      title: "Real-Time Chat Application with Admin Surveillance Panel",
      badge: "Full-Stack Real-Time Messaging",
      overview: "A responsive real-time web messaging hub providing instant communication without page reloads, fortified with two-factor email OTP authentication and full database audit logging.",
      architecture: [
        "<strong>Real-Time Synchronization:</strong> Engineered via AJAX long-polling loops against a normalized MySQL relational schema, ensuring instant dispatch and sub-200ms latency.",
        "<strong>Multi-Tier Authentication:</strong> Integrated PHPMailer for OTP verification during signup/login, Bcrypt password hashing, and active session enforcement.",
        "<strong>Relational Database:</strong> Carefully structured tables for users, message logs, emoji reactions, contact lists, and administration audit trails.",
        "<strong>Admin Command Suite:</strong> Real-time user management, content surveillance, account ban/unban capabilities, and system activity logs."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "AJAX", "PHPMailer", "XAMPP"],
      deliverables: "Complete full-stack messaging platform featuring rich user messaging and administrative oversight."
    }
  };

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = PROJECT_DETAILS[projKey];
      if (!data) return;

      playUiSound('chime');

      modalBody.innerHTML = `
        <div style="margin-bottom: 16px;">
          <span class="badge badge-accent">${data.badge}</span>
        </div>
        <h2 style="font-size: 1.8rem; margin-bottom: 14px;">${data.title}</h2>
        <p style="font-size: 1rem; line-height: 1.7; margin-bottom: 24px; color: var(--text-secondary);">${data.overview}</p>
        
        <h3 style="font-size: 1.2rem; margin-bottom: 12px; color: var(--accent-cyan);">Technical Architecture & Highlights</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px;">
          ${data.architecture.map(item => `
            <li style="display: flex; gap: 10px; font-size: 0.95rem; line-height: 1.6;">
              <i class="fa-solid fa-circle-check" style="color: var(--accent-emerald); margin-top: 4px; flex-shrink: 0;"></i>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>

        <h3 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--text-primary);">Tech Stack & Tools</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
          ${data.stack.map(s => `<span class="badge">${s}</span>`).join('')}
        </div>

        <div style="padding: 14px; background: rgba(99, 102, 241, 0.08); border-radius: 8px; border: 1px solid rgba(99, 102, 241, 0.2);">
          <strong style="color: var(--accent-cyan);"><i class="fa-solid fa-award"></i> Outcome:</strong>
          <span style="font-size: 0.9rem; color: var(--text-secondary); margin-left: 6px;">${data.deliverables}</span>
        </div>
      `;

      modal.classList.add('open');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('open');
      playUiSound('blip');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // ===================================================================
  // 15. COPY TO CLIPBOARD & TOAST
  // ===================================================================
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout;

  function showToast(msg) {
    if (!toast) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
          playUiSound('success');
        }).catch(() => {
          showToast(`Copied: ${textToCopy}`);
        });
      }
    });
  });

  // ===================================================================
  // 16. CONTACT FORM SUBMISSION
  // ===================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value;

      launchConfetti();
      playUiSound('success');
      showToast("Launching your email client to send message... 🚀");

      const mailtoUri = `mailto:nairmakkshaykanna006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Akkshay,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      setTimeout(() => {
        window.location.href = mailtoUri;
      }, 700);
    });
  }

  // ===================================================================
  // 17. ACTIVE NAV LINK ON SCROLL
  // ===================================================================
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  });

  // ===================================================================
  // 18. PURE VANILLA CANVAS CONFETTI EFFECT
  // ===================================================================
  const confettiCanvas = document.getElementById('confetti-canvas');
  let confettiCtx = null;
  let confettiPieces = [];
  let confettiAnimationId = null;

  if (confettiCanvas) {
    confettiCtx = confettiCanvas.getContext('2d');
    function resizeConfetti() {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
    resizeConfetti();
    window.addEventListener('resize', resizeConfetti);
  }

  function launchConfetti() {
    if (!confettiCanvas || !confettiCtx) return;

    confettiPieces = [];
    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#a855f7'];

    for (let i = 0; i < 90; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
        y: window.innerHeight * 0.4 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -12 - 4,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    if (!confettiAnimationId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.012;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.max(p.opacity, 0);
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      confettiCtx.restore();

      if (p.opacity <= 0 || p.y > window.innerHeight) {
        confettiPieces.splice(i, 1);
      }
    }

    if (confettiPieces.length > 0) {
      confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiAnimationId = null;
    }
  }

  document.querySelectorAll('.confetti-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      launchConfetti();
      playUiSound('chime');
    });
  });

});
