/**
 * Main Application Logic for Akkshay Kanna M Portfolio
 * Executive Classy Edition (Champagne Gold & Obsidian Palette)
 * Color-Matched to Black Tailored Suit Studio Portrait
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
  let isSoundEnabled = true;
  try {
    isSoundEnabled = localStorage.getItem('akkshay_portfolio_sound') !== 'false';
  } catch (e) {}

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
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.08);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(659.25, now);
        osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.32);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      }
    } catch (e) {
      // Audio policy fallback
    }
  }

  function updateSoundButton() {
    if (!soundToggleBtn) return;
    const icon = soundToggleBtn.querySelector('i');
    if (isSoundEnabled) {
      if (icon) icon.className = 'fa-solid fa-volume-high';
      soundToggleBtn.classList.remove('sound-off');
      soundToggleBtn.title = 'Sound FX: Enabled (Click to Mute)';
    } else {
      if (icon) icon.className = 'fa-solid fa-volume-xmark';
      soundToggleBtn.classList.add('sound-off');
      soundToggleBtn.title = 'Sound FX: Muted (Click to Enable)';
    }
  }

  if (soundToggleBtn) {
    updateSoundButton();
    soundToggleBtn.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      try {
        localStorage.setItem('akkshay_portfolio_sound', isSoundEnabled);
      } catch (e) {}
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
  document.querySelectorAll('.sound-btn, .btn, .nav-link, .skill-tab, .matcher-pill, .cmd-pill, .preset-pill').forEach(el => {
    el.addEventListener('click', () => playUiSound('pop'));
  });

  // ===================================================================
  // 3. SIGNATURE BLACK & GOLD PALETTE (PERMANENTLY LOCKED)
  // ===================================================================
  document.documentElement.setAttribute('data-theme', 'champagne');
  try {
    localStorage.setItem('akkshay_portfolio_theme', 'champagne');
  } catch (e) {}

  // ===================================================================
  // 4. COMMAND PALETTE (CTRL+K SPOTLIGHT SEARCH)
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
        window.open('resume.html', '_blank', 'noopener,noreferrer');
      } else if (action === 'terminal') {
        const termBtn = document.getElementById('terminal-toggle-btn');
        if (termBtn) termBtn.click();
      } else if (action === 'copy-email') {
        const emailAddr = 'nairmakkshaykanna006@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(emailAddr).then(() => {
            showToast('Copied email to clipboard!');
            playUiSound('success');
          }).catch(() => {
            showToast(`Email: ${emailAddr}`);
          });
        } else {
          showToast(`Email: ${emailAddr}`);
        }
      } else if (action === 'confetti') {
        launchConfetti();
        playUiSound('success');
      }
    });
  });

  // ===================================================================
  // 5. READING SCROLL PROGRESS BAR, NAVBAR, ACTIVE LINK & BACK-TO-TOP
  // ===================================================================
  const progressBar = document.getElementById('scroll-progress');
  const navbarEl = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('back-to-top');
  const progressCircle = document.getElementById('progress-circle');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-link');
  const circumference = 131.95; // 2 * Math.PI * 21

  let sectionRanges = [];
  function cacheSectionRanges() {
    sectionRanges = Array.from(sections).map(sec => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop - 130,
      bottom: sec.offsetTop - 130 + sec.offsetHeight
    }));
  }
  cacheSectionRanges();
  window.addEventListener('resize', cacheSectionRanges, { passive: true });
  window.addEventListener('load', cacheSectionRanges, { passive: true });

  let scrollTicking = false;
  let lastActiveId = '';
  let lastScrolled = false;
  let lastTopVisible = false;

  function handleScrollUpdate() {
    scrollTicking = false;
    // Read phase first (prevents forced synchronous layout)
    const currentY = window.scrollY || window.pageYOffset;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = totalHeight > 0 ? Math.min(Math.max(currentY / totalHeight, 0), 1) : 0;

    let activeId = lastActiveId;
    for (let i = 0; i < sectionRanges.length; i++) {
      const r = sectionRanges[i];
      if (currentY >= r.top && currentY < r.bottom) {
        activeId = r.id;
        break;
      }
    }

    // Write phase only when values actually changed
    if (progressBar) progressBar.style.width = `${(scrollPercent * 100).toFixed(2)}%`;
    if (progressCircle) progressCircle.style.strokeDashoffset = (circumference - (scrollPercent * circumference)).toFixed(2);

    const isScrolled = currentY > 60;
    if (navbarEl && isScrolled !== lastScrolled) {
      lastScrolled = isScrolled;
      navbarEl.classList.toggle('scrolled', isScrolled);
    }

    const isTopVisible = currentY > 400;
    if (backToTopBtn && isTopVisible !== lastTopVisible) {
      lastTopVisible = isTopVisible;
      backToTopBtn.classList.toggle('visible', isTopVisible);
    }

    if (activeId !== lastActiveId) {
      lastActiveId = activeId;
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${activeId}`);
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(handleScrollUpdate);
    }
  }, { passive: true });
  handleScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      playUiSound('chime');
    });
  }

  // ===================================================================
  // 6. 3D MULTI-LAYER OPTICAL PARALLAX & DYNAMIC LIGHT SPOTLIGHT
  // ===================================================================
  const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const interactiveCards = document.querySelectorAll('.glass-card, .bento-item, .timeline-entry-card, .edu-card, .distinction-card, .classy-matcher-card, .classy-contact-card, .classy-project-card, .skill-card');
  if (hasFinePointer && !prefersReducedMotion) {
    interactiveCards.forEach(card => {
      let cardRaf = 0;
      let latestX = 0;
      let latestY = 0;
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        latestX = e.clientX - rect.left;
        latestY = e.clientY - rect.top;
        if (!cardRaf) {
          cardRaf = requestAnimationFrame(() => {
            cardRaf = 0;
            card.style.setProperty('--mouse-x', `${latestX}px`);
            card.style.setProperty('--mouse-y', `${latestY}px`);
          });
        }
      }, { passive: true });
    });
  }

  // Portrait 3D Multi-Layer Optical Parallax with Specular Glare Tracking (rAF-throttled)
  const portraitWrap = document.getElementById('portrait-stage');
  const portraitImg = document.getElementById('profile-img');
  const portraitBadge = document.getElementById('portrait-badge-bottom');
  const bokehOrbs = document.querySelectorAll('.portrait-bokeh');

  if (portraitWrap && hasFinePointer && !prefersReducedMotion) {
    let portraitRaf = 0;
    let pX = 0;
    let pY = 0;
    let pPctX = 50;
    let pPctY = 50;

    portraitWrap.addEventListener('mousemove', (e) => {
      const rect = portraitWrap.getBoundingClientRect();
      pX = (e.clientX - rect.left) / rect.width - 0.5;
      pY = (e.clientY - rect.top) / rect.height - 0.5;
      pPctX = ((e.clientX - rect.left) / rect.width) * 100;
      pPctY = ((e.clientY - rect.top) / rect.height) * 100;

      if (!portraitRaf) {
        portraitRaf = requestAnimationFrame(() => {
          portraitRaf = 0;
          const tiltX = (-pY * 12).toFixed(2);
          const tiltY = (pX * 14).toFixed(2);
          portraitWrap.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.018, 1.018, 1.018)`;

          if (portraitImg) {
            portraitImg.style.transform = `scale(1.05) translate3d(${(-pX * 14).toFixed(1)}px, ${(-pY * 14).toFixed(1)}px, 0)`;
          }

          if (portraitBadge && window.innerWidth > 768) {
            portraitBadge.style.transform = `translate3d(${(pX * 16).toFixed(1)}px, ${(pY * 16).toFixed(1)}px, 35px)`;
          }

          bokehOrbs.forEach((orb, i) => {
            const factor = (i + 1) * 7;
            orb.style.transform = `translate3d(${(pX * factor).toFixed(1)}px, ${(pY * factor).toFixed(1)}px, 0)`;
          });

          portraitWrap.style.setProperty('--portrait-glare-x', `${pPctX.toFixed(1)}%`);
          portraitWrap.style.setProperty('--portrait-glare-y', `${pPctY.toFixed(1)}%`);
        });
      }
    }, { passive: true });

    portraitWrap.addEventListener('mouseleave', () => {
      if (portraitRaf) {
        cancelAnimationFrame(portraitRaf);
        portraitRaf = 0;
      }
      portraitWrap.style.transform = '';
      if (portraitImg) portraitImg.style.transform = '';
      if (portraitBadge) portraitBadge.style.transform = '';
      bokehOrbs.forEach(orb => { orb.style.transform = ''; });
    });
  }

  // ===================================================================
  // 7. MOBILE MENU TOGGLE (HAMBURGER DRAWER WITH ACCESSIBILITY)
  // ===================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  function setMobileMenuState(open) {
    if (!mobileMenuBtn || !navLinks) return;
    navLinks.classList.toggle('mobile-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close Navigation Menu' : 'Open Navigation Menu');
    const icon = mobileMenuBtn.querySelector('i');
    if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navLinks.classList.contains('mobile-open');
      setMobileMenuState(willOpen);
      playUiSound('blip');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        setMobileMenuState(false);
      });
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('mobile-open') && !navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        setMobileMenuState(false);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('mobile-open')) {
        setMobileMenuState(false);
        mobileMenuBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && navLinks.classList.contains('mobile-open')) {
        setMobileMenuState(false);
      }
    }, { passive: true });
  }

  // ===================================================================
  // 8. CLASSY TYPEWRITER EFFECT
  // ===================================================================
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    'Artificial Intelligence & Data Science',
    'Full-Stack Web Engineering',
    'Real-Time Message Architecture',
    'Applied Cybersecurity & Threat Detection'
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
      typeSpeed = 1800;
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
  // 9. RECRUITER ROLE MATCH INTERACTIVE MODULE
  // ===================================================================
  const rolePills = document.querySelectorAll('.matcher-pill');
  const matchPercent = document.getElementById('match-percent');
  const matchTitle = document.getElementById('match-title');
  const matchText = document.getElementById('match-text');
  const matchSkillsTags = document.getElementById('match-skills-tags');

  const ROLE_DATA = {
    frontend: {
      percent: "98%",
      title: "Software Developer Role",
      desc: "Combines front-end engineering precision from industry internship at Pinnacle Systems with core programming in Python, Java, C/C++, and robust back-end web architecture. Skilled in data structures, OOP design patterns, relational DBMS, and building secure real-time web applications.",
      skills: ["Python & Java", "JavaScript (ES6+)", "HTML5 & CSS3", "MySQL & SQL", "OOP & Data Structures", "RESTful Architecture"]
    },
    fullstack: {
      percent: "96%",
      title: "Full-Stack Web Developer Role",
      desc: "Proven track record engineering complete full-stack web platforms: Real-Time Chat System with AJAX message streaming, OTP verification, and administrative monitoring; paired with relational MySQL database modeling, secure PHP endpoints, and input sanitization.",
      skills: ["JavaScript", "PHP", "MySQL & Relational SQL", "AJAX Polling", "Authentication & OTP", "App Security", "XAMPP"]
    },
    ai: {
      percent: "94%",
      title: "AI & Python Developer Role",
      desc: "Pursuing MCA with deep specialization in Artificial Intelligence & Data Science at Amrita Vishwa Vidyapeetham. Built ScamShield AI featuring rule-based heuristic scoring and OCR screenshot text extraction via Tesseract.js. Certified by Infosys Springboard in AI and IoT.",
      skills: ["Python", "Machine Learning Paradigms", "Tesseract.js OCR", "Threat Classification", "Data Analytics", "Infosys Springboard AI"]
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
      matchSkillsTags.innerHTML = data.skills.map(s => `<span class="classy-tag">${s}</span>`).join(' ');
    });
  });

  // ===================================================================
  // 10. SKILLS FILTERING TABS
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
  // 11. SCAMSHIELD AI INTERACTIVE RISK ENGINE & 1-CLICK PRESETS
  // ===================================================================
  const scamInput = document.getElementById('scam-test-input');
  const scamBtn = document.getElementById('scam-analyze-btn');
  const riskBadge = document.getElementById('risk-score-badge');
  const riskExplanation = document.getElementById('risk-explanation');
  const presetButtons = document.querySelectorAll('.preset-pill');

  const PRESETS = {
    phish: "URGENT: Your bank account is locked! Click http://secure-verify-alert.com/login now to prevent suspension",
    job: "Congratulations! You have been selected for Amazon Work From Home. Daily salary 5000 INR. Send registration fee to activate account immediately.",
    safe: "Hi Akkshay, please review the latest pull request on GitHub when you get a moment. Looking forward to our sprint sync."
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
        triggers.push(`Financial trigger "${w}"`);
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
  // 12. REAL-TIME CHAT SIMULATOR WITH TYPING INDICATOR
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
    bubble.className = `chat-entry ${isOutgoing ? 'outgoing' : 'incoming'} chat-msg-animated`;

    if (!isOutgoing) {
      const senderSpan = document.createElement('span');
      senderSpan.className = 'chat-sender';
      senderSpan.textContent = 'Akkshay Kanna:';
      bubble.appendChild(senderSpan);
      bubble.appendChild(document.createTextNode(` ${text}`));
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
  // 13. PROJECT DETAILS MODAL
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
          <span class="gold-badge">${data.badge}</span>
        </div>
        <h2 style="font-size: 1.8rem; margin-bottom: 14px; font-family: var(--font-serif);">${data.title}</h2>
        <p style="font-size: 1rem; line-height: 1.7; margin-bottom: 24px; color: var(--text-secondary);">${data.overview}</p>
        
        <h3 style="font-size: 1.15rem; margin-bottom: 12px; color: var(--accent-gold); font-family: var(--font-serif);">Technical Architecture & Highlights</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px;">
          ${data.architecture.map(item => `
            <li style="display: flex; gap: 10px; font-size: 0.95rem; line-height: 1.6;">
              <i class="fa-solid fa-check" style="color: var(--accent-gold); margin-top: 4px; flex-shrink: 0;"></i>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>

        <h3 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--text-primary); font-family: var(--font-serif);">Tech Stack & Frameworks</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px;">
          ${data.stack.map(s => `<span class="classy-tag">${s}</span>`).join('')}
        </div>

        <div style="padding: 14px; background: rgba(212, 175, 55, 0.08); border-radius: 8px; border: 1px solid var(--border-color);">
          <strong style="color: var(--accent-gold);"><i class="fa-solid fa-award"></i> Outcome:</strong>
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

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }

  // Certificate Modal Viewer
  const CERT_DETAILS = {
    'google-ambassador-2026': {
      badge: 'Google Student Ambassador Program 2026',
      title: 'My 2027: Make It Happen Night',
      issuer: 'Google • Issued December 14, 2026',
      summary: 'Awarded to Akkshay Kanna M for actively participating in the Product Trial organised under the Google Student Ambassador Program 2026 — exploring Gemini for goal planning, creating a vision board with Nano Banana, and generating an original motivational track with Lyria.',
      imgSrc: 'assets/google-student-ambassador-2026.jpg',
      imgAlt: 'Google Student Ambassador Program 2026 - My 2027: Make It Happen Night Certificate of Participation for Akkshay Kanna M'
    },
    'infosys-c': {
      badge: 'Infosys Springboard Certification',
      title: 'Course Completion: Programming in C',
      issuer: 'Infosys Springboard • Issued July 6, 2026',
      summary: 'Course Completion Certificate awarded to M. Akkshay Kanna for successfully completing Programming in C via Infosys Springboard (verifiable via Infosys OnWingspan QR verification).',
      imgSrc: 'assets/infosys-programming-in-c.jpg',
      imgAlt: 'Infosys Springboard Course Completion Certificate - Programming in C awarded to M. Akkshay Kanna on July 6, 2026'
    },
    'infosys-iot': {
      badge: 'Infosys Springboard Certification',
      title: 'Course Completion: IoT Platforms Overview',
      issuer: 'Infosys Springboard • Issued August 3, 2026',
      summary: 'Course Completion Certificate awarded to M. Akkshay Kanna for successfully completing IoT Platforms Overview via Infosys Springboard (verifiable via Infosys OnWingspan QR verification).',
      imgSrc: 'assets/infosys-iot-platforms-overview.jpg',
      imgAlt: 'Infosys Springboard Course Completion Certificate - IoT Platforms Overview awarded to M. Akkshay Kanna on August 3, 2026'
    },
    'infosys-ai': {
      badge: 'Infosys Springboard Certification',
      title: 'Course Completion: Introduction to Artificial Intelligence',
      issuer: 'Infosys Springboard • Completed Oct 26, 2026 (Issued Dec 20, 2026)',
      summary: 'Course Completion Certificate awarded to M. Akkshay Kanna for successfully completing Introduction to Artificial Intelligence via Infosys Springboard (verifiable via Infosys OnWingspan QR verification).',
      imgSrc: 'assets/infosys-intro-to-ai.jpg',
      imgAlt: 'Infosys Springboard Course Completion Certificate - Introduction to Artificial Intelligence awarded to M. Akkshay Kanna on October 26, 2026'
    },
    'ai-nextgen-vit-2026': {
      badge: "NEXAI'26 Industry Academia Conclave",
      title: 'AI NextGen Summit: Next-Generation AI Tools',
      issuer: 'Vellore Institute of Technology (VIT), SCOPE • October 21–22, 2026',
      summary: 'Certificate of Participation awarded to Akkshay Kanna M (Amrita Vishwa Vidyapeetham) for actively participating in the two-day workshop "AI NextGen Summit: Empowering Educators, Researchers, and Developers with Next-Generation AI Tools" organized by the School of Computer Science and Engineering (SCOPE), VIT Vellore.',
      imgSrc: 'assets/ai-nextgen-summit-vit-2026.jpg',
      imgAlt: 'Certificate of Participation - AI NextGen Summit Two-Day Workshop at VIT Vellore NEXAI 2026 for Akkshay Kanna M'
    },
    'kerala-cyber-responder': {
      badge: 'Cyber Safety Certification',
      title: 'Cyber First Responder Awareness Programme',
      issuer: 'Kerala Police (Cyber Operations & Cyber Division) • CLICK Initiative',
      summary: 'Certificate awarded to Akkshay Kanna M by Kerala Police (signed by ADGP Cyber Operations and DGP & State Police Chief) in recognition of completing the Cyber First Responder Awareness Programme and taking the Cyber Safety Pledge.',
      imgSrc: 'assets/kerala-police-cyber-first-responder.jpg',
      imgAlt: 'Kerala Police Cyber First Responder Awareness Programme Certificate awarded to Akkshay Kanna M'
    }
  };

  document.querySelectorAll('.cert-modal-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const certKey = btn.getAttribute('data-cert');
      const cert = CERT_DETAILS[certKey];
      if (!cert || !modal || !modalBody) return;

      playUiSound('chime');
      modalBody.innerHTML = '';

      const badgeWrap = document.createElement('div');
      badgeWrap.className = 'cert-modal-badge-wrap';
      const badge = document.createElement('span');
      badge.className = 'gold-badge';
      badge.textContent = cert.badge;
      badgeWrap.appendChild(badge);

      const title = document.createElement('h2');
      title.className = 'cert-modal-title';
      title.textContent = cert.title;

      const issuer = document.createElement('p');
      issuer.className = 'cert-modal-issuer';
      issuer.textContent = cert.issuer;

      const frame = document.createElement('div');
      frame.className = 'cert-modal-frame';
      const img = document.createElement('img');
      img.src = cert.imgSrc;
      img.alt = cert.imgAlt;
      img.className = 'cert-modal-img';
      img.loading = 'eager';
      img.decoding = 'async';
      frame.appendChild(img);

      const summary = document.createElement('p');
      summary.className = 'cert-modal-summary';
      summary.textContent = cert.summary;

      modalBody.appendChild(badgeWrap);
      modalBody.appendChild(title);
      modalBody.appendChild(issuer);
      modalBody.appendChild(frame);
      modalBody.appendChild(summary);

      modal.classList.add('open');
    });
  });

  // ===================================================================
  // 14. COPY TO CLIPBOARD & TOAST
  // ===================================================================
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout;

  function showToast(msg) {
    if (!toast || !toastMessage) return;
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
      if (!textToCopy) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
          playUiSound('success');
        }).catch(() => {
          showToast(`Contact info: ${textToCopy}`);
        });
      } else {
        showToast(`Contact info: ${textToCopy}`);
      }
    });
  });

  // ===================================================================
  // 15. CONTACT FORM SUBMISSION
  // ===================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('contact-name')?.value || '').trim();
      const email = (document.getElementById('contact-email')?.value || '').trim();
      const subject = (document.getElementById('contact-subject')?.value || '').trim();
      const message = (document.getElementById('contact-message')?.value || '').trim();

      if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid name, email, subject, and message.');
        return;
      }

      launchConfetti();
      playUiSound('success');
      showToast("Launching your email client to dispatch message...");

      const mailtoUri = `mailto:nairmakkshaykanna006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Dear Akkshay,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      setTimeout(() => {
        window.location.href = mailtoUri;
      }, 700);
    });
  }

  // (Active nav link updates handled in unified scroll handler above)

  // ===================================================================
  // 17. CLASSY METALLIC GOLD CANVAS CONFETTI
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
    const colors = ['#d4af37', '#c5a880', '#fef3c7', '#ffffff', '#e2e8f0', '#94a3b8'];

    for (let i = 0; i < 90; i++) {
      confettiPieces.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
        y: window.innerHeight * 0.4 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 12,
        vy: Math.random() * -10 - 4,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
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

  // ===================================================================
  // 18. ANIMATED LUXURY METRICS DIGIT COUNTER
  // ===================================================================
  const metricDigits = document.querySelectorAll('.metric-digit');
  let metricsAnimated = false;

  const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !metricsAnimated) {
        metricsAnimated = true;
        animateMetrics();
      }
    });
  }, { threshold: 0.35 });

  const metricsRibbon = document.querySelector('.hero-metrics-ribbon');
  if (metricsRibbon) metricsObserver.observe(metricsRibbon);

  function animateMetrics() {
    metricDigits.forEach(digitEl => {
      const originalText = digitEl.textContent.trim();
      const match = originalText.match(/^(\d+)(.*)$/);
      if (!match) return;
      const targetVal = parseInt(match[1], 10);
      const suffix = match[2];
      const isPadded = originalText.startsWith('0') && targetVal < 10;

      const duration = 1200;
      const startTime = performance.now();

      function updateCounter(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeVal = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = Math.round(targetVal * easeVal);
        const formatted = isPadded ? String(currentVal).padStart(2, '0') : String(currentVal);
        digitEl.textContent = formatted + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          digitEl.textContent = originalText;
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  // ===================================================================
  // 19. LUXURY SCROLL REVEAL ENGINE WITH STAGGERED CASCADES
  // ===================================================================
  const revealTargets = document.querySelectorAll(`
    .section-badge,
    .section-title,
    .section-subtitle,
    .classy-bento-grid > div,
    .classy-matcher-card,
    .classy-project-card,
    .timeline-entry-card,
    .edu-card,
    .distinction-card,
    .classy-contact-card,
    .classy-form-card
  `);

  revealTargets.forEach((el) => {
    el.classList.add('classy-reveal');
    const parent = el.parentElement;
    if (parent && (parent.classList.contains('classy-bento-grid') || parent.classList.contains('projects-editorial-grid') || parent.classList.contains('editorial-distinctions-grid') || parent.classList.contains('classy-education-grid'))) {
      const siblings = Array.from(parent.children);
      const childIndex = siblings.indexOf(el);
      if (childIndex >= 0) {
        el.classList.add(`stagger-${(childIndex % 6) + 1}`);
      }
    }
  });

  if ('IntersectionObserver' in window) {
    const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px'
    });

    revealTargets.forEach(el => scrollRevealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-revealed'));
  }

  // ===================================================================
  // 20. LIQUID GOLD WAVE RIPPLE ON INTERACTIVE CLICKS
  // ===================================================================
  document.querySelectorAll('.btn, .sound-btn, .nav-cta, .matcher-pill, .preset-pill, .skill-tab, .copy-btn').forEach(btn => {
    btn.classList.add('luxury-ripple-host');
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const circle = document.createElement('span');
      const diameter = Math.max(rect.width, rect.height);
      const radius = diameter / 2;
      const isKeyboardClick = e.clientX === 0 && e.clientY === 0;
      const clickX = isKeyboardClick ? rect.width / 2 : (e.clientX - rect.left);
      const clickY = isKeyboardClick ? rect.height / 2 : (e.clientY - rect.top);

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${clickX - radius}px`;
      circle.style.top = `${clickY - radius}px`;
      circle.classList.add('luxury-ripple');

      const existingRipple = btn.querySelector('.luxury-ripple');
      if (existingRipple) existingRipple.remove();

      btn.appendChild(circle);

      setTimeout(() => {
        circle.remove();
      }, 700);
    });
  });

});
