// ---------- Header scroll state ----------
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ---------- Mobile nav ----------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---------- Impact counters + thali fill ----------
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = el.dataset.decimal ? parseInt(el.dataset.decimal) : 0;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + (decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString('en-IN')) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + (decimals ? target.toFixed(decimals) : target.toLocaleString('en-IN')) + suffix;
    }
    requestAnimationFrame(tick);
  }

  function animateThali(circle) {
    const target = parseFloat(circle.dataset.target);
    const fullR = 27;
    circle.style.transformOrigin = '38px 38px';
    circle.style.transform = 'scale(0)';
    circle.style.transition = 'transform 1.4s cubic-bezier(.22,.68,.32,1)';
    requestAnimationFrame(() => {
      circle.style.transform = `scale(${target})`;
    });
  }

  const impactSection = document.getElementById('impact');
  let impactAnimated = false;
  const impactIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !impactAnimated) {
        impactAnimated = true;
        document.querySelectorAll('.impact-num').forEach(animateCount);
        document.querySelectorAll('.thali-fill').forEach(animateThali);
      }
    });
  }, { threshold: 0.3 });
  impactIO.observe(impactSection);

  // ---------- Donation card selection ----------
  const donateCards = document.querySelectorAll('.donate-card[data-amount]');
  const customCard = document.getElementById('customCard');
  const customAmount = document.getElementById('customAmount');
  const finalBtn = document.getElementById('finalDonateBtn');
  let selectedAmount = 99;

  function selectCard(card, amount) {
    document.querySelectorAll('.donate-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedAmount = amount;
    finalBtn.textContent = `Donate ₹${amount.toLocaleString('en-IN')} Now`;
  }

  donateCards.forEach(card => {
    card.addEventListener('click', () => selectCard(card, parseInt(card.dataset.amount)));
  });

  customCard.addEventListener('click', (e) => {
    if (e.target !== customAmount) customAmount.focus();
  });
  customAmount.addEventListener('input', () => {
    const val = parseInt(customAmount.value) || 0;
    if (val > 0) selectCard(customCard, val);
  });

  finalBtn.addEventListener('click', () => showToast(`Thank you for your gift of ₹${selectedAmount.toLocaleString('en-IN')}! Redirecting to secure checkout…`));
  document.querySelectorAll('.hero-ctas .btn-primary, .final-cta .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // let the anchor scroll happen naturally; toast confirms intent when landing on donate section
    });
  });

  // ---------- Toast ----------
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;
  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
  }

  // ---------- Testimonial tabs ----------
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.t-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      item.classList.toggle('open', !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    });
  });
