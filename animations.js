document.addEventListener('DOMContentLoaded', () => {
  // Typing animation
  const typedEl = document.querySelector('.typed-text');
  let cursorEl = document.querySelector('.cursor');

  if (!typedEl) {
    console.warn('Typing animation: .typed-text element not found.');
    return;
  }

  if (!cursorEl) {
    cursorEl = document.createElement('span');
    cursorEl.className = 'cursor';
    cursorEl.textContent = '|';
    typedEl.insertAdjacentElement('afterend', cursorEl);
  }

  const words = ["a Student", "a Web Developer", "a Designer", "a Problem Solver"];
  let wordIndex = 0;
  let charIndex = 0;
  const typingDelay = 90;
  const erasingDelay = 45;
  const newWordDelay = 1400;

  function type() {
    if (charIndex < words[wordIndex].length) {
      typedEl.textContent += words[wordIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      setTimeout(erase, newWordDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedEl.textContent = words[wordIndex].slice(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, typingDelay + 200);
    }
  }

  if (words.length) setTimeout(type, newWordDelay + 200);

  // Hamburger Menu + Overlay
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const overlay = document.getElementById("overlay");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  // Close menu when clicking a link
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      overlay.classList.remove("active");
    });
  });

  // Clicking overlay closes menu
  overlay.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
  });

  // SCROLL REVEAL ANIMATION
  function revealElements() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const revealTop = el.getBoundingClientRect().top;

      if (revealTop < windowHeight - 100) {
        el.classList.add("active");
        
        // Animate skill bars
        if (el.classList.contains("skills-category")) {
          animateSkillBars();
        }
      }
    });
  }

  // Animate skill bars
  function animateSkillBars() {
    const skillLevels = document.querySelectorAll(".skill-level");
    
    skillLevels.forEach(skill => {
      const level = skill.getAttribute("data-level");
      skill.style.width = level + "%";
    });
  }

  // Header scroll effect
  const header = document.querySelector('header');
  const backToTop = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    // Header effect
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Back to top button
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    
    // Reveal elements on scroll
    revealElements();
  });

  // Back to top functionality
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // Card hover effects
  const cards = document.querySelectorAll('.card.hover-effect');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // Initialize animations on page load
  revealElements();
  
  // Animate skill bars after a short delay
  setTimeout(() => {
    animateSkillBars();
  }, 500);
});