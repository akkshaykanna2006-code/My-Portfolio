/**
 * Main Application Logic for Akkshay Kanna M Portfolio
 * Pure Vanilla JavaScript (ES6+) - Zero External Dependencies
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
  // 2. THEME TOGGLE (DARK / LIGHT MODE)
  // ===================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve saved theme or default to dark
  const savedTheme = localStorage.getItem('akkshay_portfolio_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('akkshay_portfolio_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} mode`);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (icon) {
      if (theme === 'light') {
        icon.className = 'fa-solid fa-sun';
        themeToggleBtn.title = 'Switch to Dark Mode';
      } else {
        icon.className = 'fa-solid fa-moon';
        themeToggleBtn.title = 'Switch to Light Mode';
      }
    }
  }

  // ===================================================================
  // 3. MOBILE MENU TOGGLE
  // ===================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const isOpen = navLinks.classList.contains('mobile-open');
      mobileMenuBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    // Close menu when clicking any nav item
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
  // 4. TYPEWRITER EFFECT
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
      // Pause at complete word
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
  // 5. SKILLS FILTERING TABS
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
  // 6. SCAMSHIELD AI INTERACTIVE RISK ENGINE SIMULATOR
  // ===================================================================
  const scamInput = document.getElementById('scam-test-input');
  const scamBtn = document.getElementById('scam-analyze-btn');
  const riskBadge = document.getElementById('risk-score-badge');
  const riskExplanation = document.getElementById('risk-explanation');

  function evaluateScamRisk(text) {
    if (!text || text.trim() === '') {
      return { score: 10, level: 'low', label: 'LOW RISK (10%)', reason: 'No suspicious keywords or malicious patterns detected.' };
    }

    const lower = text.toLowerCase();
    let score = 5;
    const triggers = [];

    // Threat Patterns
    const urgentWords = ['urgent', 'immediately', 'alert', 'action required', 'warning', 'locked', 'suspended', 'limited time'];
    const financialWords = ['bank account', 'credit card', 'lottery', 'prize', 'inr', 'cash prize', '50,000', 'claim now', 'refund', 'crypto'];
    const credentialWords = ['password', 'otp', 'pin', 'verify now', 'click here', 'login now', 'credentials'];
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
        triggers.push(`Financial/reward trigger "${w}"`);
      }
    });

    credentialWords.forEach(w => {
      if (lower.includes(w)) {
        score += 25;
        triggers.push(`Credential/Action trigger "${w}"`);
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
    });

    scamInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        scamBtn.click();
      }
    });
  }

  // ===================================================================
  // 7. REAL-TIME CHAT SIMULATOR
  // ===================================================================
  const chatInput = document.getElementById('chat-sim-input');
  const chatSendBtn = document.getElementById('chat-sim-send');
  const chatBox = document.getElementById('chat-messages-box');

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

    // Simulate instant real-time response from server
    setTimeout(() => {
      const reply = botResponses[botIndex % botResponses.length];
      botIndex++;
      appendChatMessage(reply, false);
    }, 600);
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', handleChatSend);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleChatSend();
    });
  }

  // ===================================================================
  // 8. PROJECT DETAILS MODAL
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
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // ===================================================================
  // 9. COPY TO CLIPBOARD & TOAST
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
        }).catch(() => {
          showToast(`Copied: ${textToCopy}`);
        });
      }
    });
  });

  // ===================================================================
  // 10. CONTACT FORM SUBMISSION
  // ===================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value;

      // Construct mailto URI
      const mailtoUri = `mailto:nairmakkshaykanna006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Akkshay,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      showToast("Launching your email client to send message...");
      setTimeout(() => {
        window.location.href = mailtoUri;
      }, 700);
    });
  }

  // ===================================================================
  // 11. ACTIVE NAV LINK ON SCROLL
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

});
