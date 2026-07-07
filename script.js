document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- Sticky Header ---
  const header = document.getElementById('header');
  const stickyHeader = () => {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    }
  };
  window.addEventListener('scroll', stickyHeader);
  stickyHeader(); // Run initial check

  // --- Mobile Hamburger Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Active Link Highlight on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const activeLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', scrollActive);
  scrollActive(); // Run initial check

  // --- Card Mouse Glow Interaction ---
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

  // --- Pricing Toggle Logic ---
  const pricingToggle = document.getElementById('pricing-toggle');
  const monthlyLabel = document.querySelector('.monthly-label');
  const yearlyLabel = document.querySelector('.yearly-label');
  const priceAmounts = document.querySelectorAll('.price-amount');

  if (pricingToggle) {
    pricingToggle.addEventListener('click', () => {
      pricingToggle.classList.toggle('active');
      const isYearly = pricingToggle.classList.contains('active');

      if (isYearly) {
        monthlyLabel.classList.remove('active');
        yearlyLabel.classList.add('active');
      } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
      }

      priceAmounts.forEach(amount => {
        const monthlyPrice = parseInt(amount.getAttribute('data-monthly'));
        const yearlyPrice = parseInt(amount.getAttribute('data-yearly'));

        let start = parseInt(amount.textContent);
        let target = isYearly ? yearlyPrice : monthlyPrice;
        let duration = 250; // duration in ms
        let startTime = null;

        function animatePrice(timestamp) {
          if (!startTime) startTime = timestamp;
          let progress = timestamp - startTime;
          let currentVal = Math.round(start + (target - start) * Math.min(progress / duration, 1));
          amount.textContent = currentVal;
          
          if (progress < duration) {
            requestAnimationFrame(animatePrice);
          } else {
            amount.textContent = target; // Ensure exact final value
          }
        }
        requestAnimationFrame(animatePrice);
      });
    });
  }

  // --- Testimonial Slider ---
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dots = document.querySelectorAll('.slider-dot');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  if (slides.length > 0) {
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        showSlide(index);
      });
    });

    const startSlideShow = () => {
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 6000);
    };

    const stopSlideShow = () => {
      clearInterval(slideInterval);
    };

    startSlideShow();

    const sliderContainer = document.querySelector('.testimonials-slider-container');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', stopSlideShow);
      sliderContainer.addEventListener('mouseleave', startSlideShow);
    }
  }

  // --- Contact Form Submission & Validation ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      const showError = (input, show) => {
        const group = input.closest('.form-group');
        if (show) {
          group.classList.add('error');
          isValid = false;
        } else {
          group.classList.remove('error');
        }
      };

      // Validate Name
      if (!nameInput.value.trim()) {
        showError(nameInput, true);
      } else {
        showError(nameInput, false);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, true);
      } else {
        showError(emailInput, false);
      }

      // Validate Subject
      if (!subjectInput.value) {
        showError(subjectInput, true);
      } else {
        showError(subjectInput, false);
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        showError(messageInput, true);
      } else {
        showError(messageInput, false);
      }

      if (isValid) {
        // Send state trigger
        const submitBtn = contactForm.querySelector('.submit-btn');
        const submitText = submitBtn.querySelector('span');
        const originalText = submitText.textContent;
        
        submitBtn.disabled = true;
        submitText.textContent = 'Sending Message...';

        // Mock ajax submission
        setTimeout(() => {
          submitBtn.disabled = false;
          submitText.textContent = originalText;

          // Display success state banner
          formStatus.className = 'form-status success';
          formStatus.querySelector('.status-message').textContent = 'Thank you! Your message has been sent successfully. We will get back to you shortly.';
          formStatus.style.display = 'block';

          // Reset forms inputs
          contactForm.reset();

          // Auto hide status message
          setTimeout(() => {
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';
          }, 5000);
        }, 1500);
      }
    });

    // Dynamic blur/change validations
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        const group = input.closest('.form-group');
        if (input.required && !input.value.trim()) {
          group.classList.add('error');
        }
      });

      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (input.value.trim()) {
          // If input has some value, remove error unless it's email which checks syntax
          if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(input.value.trim())) {
              group.classList.remove('error');
            }
          } else {
            group.classList.remove('error');
          }
        }
      });
    });
  }
});
