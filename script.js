// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== STICKY NAVBAR SHRINK + ACTIVE LINK =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('shrink', window.scrollY > 30);

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ===== SEARCH TABS =====
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== SEARCH FORM VALIDATION =====
const searchForm = document.getElementById('searchForm');
searchForm.addEventListener('submit', e => {
  e.preventDefault();
  const checkin = searchForm.checkin.value;
  const checkout = searchForm.checkout.value;
  if (checkin && checkout && checkout < checkin) {
    alert('Check-out date must be after check-in date.');
    return;
  }
  alert('Searching best trips for you across Nepal! 🏔️');
});

// ===== NEWSLETTER FORM =====
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thanks for subscribing to Ghumna Jaam updates!');
  e.target.reset();
});

// ===== DESTINATION SLIDER =====
const destSlider = document.getElementById('destSlider');
document.getElementById('destPrev').addEventListener('click', () => {
  destSlider.scrollBy({ left: -260, behavior: 'smooth' });
});
document.getElementById('destNext').addEventListener('click', () => {
  destSlider.scrollBy({ left: 260, behavior: 'smooth' });
});

// ===== TESTIMONIAL SLIDER =====
const testiSlider = document.getElementById('testiSlider');
document.getElementById('testiPrev').addEventListener('click', () => {
  testiSlider.scrollBy({ left: -360, behavior: 'smooth' });
});
document.getElementById('testiNext').addEventListener('click', () => {
  testiSlider.scrollBy({ left: 360, behavior: 'smooth' });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      let count = 0;
      const step = Math.ceil(target / 100);
      const tick = () => {
        count += step;
        if (count >= target) {
          el.textContent = target.toLocaleString();
        } else {
          el.textContent = count.toLocaleString();
          requestAnimationFrame(tick);
        }
      };
      tick();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== DEFAULT DATES FOR SEARCH WIDGET =====
const checkinInput = document.querySelector('input[name="checkin"]');
const checkoutInput = document.querySelector('input[name="checkout"]');
const today = new Date();
const in7 = new Date(today); in7.setDate(today.getDate() + 7);
const in14 = new Date(today); in14.setDate(today.getDate() + 14);
checkinInput.value = in7.toISOString().split('T')[0];
checkoutInput.value = in14.toISOString().split('T')[0];
