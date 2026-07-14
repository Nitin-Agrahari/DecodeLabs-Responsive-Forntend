/* =========================================================
   EMBER & OAK — interactions
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navCta = document.querySelector('.nav__cta');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    if (navCta) navCta.classList.toggle('is-open', isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      if (navCta) navCta.classList.remove('is-open');
    });
  });

  /* ---------- Menu category tabs ---------- */
  const tabs = document.querySelectorAll('.menu__tab');
  const panels = document.querySelectorAll('.menu__list');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      tabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.panel === category);
      });
    });
  });

  /* ---------- Testimonial slider ---------- */
  const testimonials = document.querySelectorAll('.testimonial');
  const dotsWrap = document.getElementById('testDots');
  const prevBtn = document.getElementById('testPrev');
  const nextBtn = document.getElementById('testNext');
  let current = 0;
  let autoTimer;

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function goTo(index) {
    testimonials[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + testimonials.length) % testimonials.length;
    testimonials[current].classList.add('is-active');
    dots[current].classList.add('is-active');
  }

  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); restartAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); restartAuto(); });
  restartAuto();

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.about__grid, .menu__tabs, .menu__card, .gallery__grid, .reserve__grid, .testimonial-slider'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => observer.observe(el));

  /* ---------- Reservation form validation ---------- */
  const form = document.getElementById('reserveForm');
  const successMsg = document.getElementById('formSuccess');

  function setError(fieldName, message) {
    const field = form.querySelector(`[name="${fieldName}"]`);
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    const row = field.closest('.form-row');
    if (message) {
      row.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      row.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validatePhone(value) {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 7;
  }

  function isPastDate(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(dateStr + 'T00:00:00');
    return chosen < today;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.textContent = '';

    const name = form.name.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const phone = form.phone.value.trim();

    let valid = true;

    if (!name) {
      setError('name', 'Please tell us your name.');
      valid = false;
    } else {
      setError('name', '');
    }

    if (!date) {
      setError('date', 'Pick a date for your visit.');
      valid = false;
    } else if (isPastDate(date)) {
      setError('date', 'Choose a date from today onward.');
      valid = false;
    } else {
      setError('date', '');
    }

    if (!time) {
      setError('time', 'Pick a time.');
      valid = false;
    } else {
      setError('time', '');
    }

    if (!phone) {
      setError('phone', 'A phone number helps us confirm.');
      valid = false;
    } else if (!validatePhone(phone)) {
      setError('phone', 'That number looks incomplete.');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (!valid) return;

    const guests = form.guests.value;
    successMsg.textContent = `Thanks, ${name.split(' ')[0]} — your table for ${guests} on ${date} at ${time} is requested. We'll confirm shortly.`;
    form.reset();
    form.guests.value = '2';
  });

  /* ---------- Nav background on scroll ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20 ? '0 8px 24px -12px rgba(0,0,0,0.4)' : 'none';
  });

  /* ---------- Set min date on date input to today ---------- */
  const dateInput = document.getElementById('date');
  const todayISO = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', todayISO);
});
