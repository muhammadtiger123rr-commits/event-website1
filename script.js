/* =========================================
   Lumière Events — Main Script
   ========================================= */
(() => {
  'use strict';

  // ============ PRELOADER ============
  const preloader = document.getElementById('preloader');
  const progressFill = document.getElementById('progressFill');
  const progressPercent = document.getElementById('progressPercent');
  let p = 0;
  const preInt = setInterval(() => {
    p += Math.random() * 12 + 4;
    if (p >= 100) { p = 100; clearInterval(preInt); setTimeout(() => preloader.classList.add('hide'), 350); }
    progressFill.style.width = p + '%';
    progressPercent.textContent = Math.floor(p) + '%';
  }, 120);

  // ============ CUSTOM CURSOR ============
  const dot = document.getElementById('cursorDot');
  const glow = document.getElementById('cursorGlow');
  let mx = 0, my = 0, gx = 0, gy = 0;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
  const cursorLoop = () => { gx += (mx - gx) * .18; gy += (my - gy) * .18; glow.style.transform = `translate(${gx}px,${gy}px) translate(-50%,-50%)`; requestAnimationFrame(cursorLoop); };
  cursorLoop();
  document.querySelectorAll('a,button,.chip,.service-card,.masonry-item,.post,.member,.faq-q').forEach(el => {
    el.addEventListener('mouseenter', () => glow.classList.add('hover'));
    el.addEventListener('mouseleave', () => glow.classList.remove('hover'));
  });

  // ============ SCROLL PROGRESS + NAVBAR ============
  const nav = document.getElementById('navbar');
  const scrollProg = document.getElementById('scrollProgress');
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    const sc = window.scrollY;
    nav.classList.toggle('scrolled', sc > 60);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollProg.style.width = (sc / h * 100) + '%';
    toTop.classList.toggle('show', sc > 500);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ============ MOBILE MENU ============
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => { hamburger.classList.toggle('open'); navLinks.classList.toggle('open'); });
  document.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', e => {
    if (a.classList.contains('has-mega') && window.innerWidth < 960) { e.preventDefault(); a.classList.toggle('open'); return; }
    hamburger.classList.remove('open'); navLinks.classList.remove('open');
  }));

  // ============ THEME TOGGLE ============
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
    themeBtn.querySelector('i').className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  });

  // ============ TYPED HERO ============
  if (window.Typed) new Typed('#typed', {
    strings: ['Luxury weddings, corporate galas & unforgettable brand moments.', 'Creative direction. Flawless production. Timeless memories.', 'Award-winning events, from vision to standing ovation.'],
    typeSpeed: 40, backSpeed: 20, backDelay: 1800, loop: true
  });

  // ============ PARTICLES ============
  const canvas = document.getElementById('particlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    window.addEventListener('resize', resize); resize();
    for (let i = 0; i < 60; i++) particles.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .5, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, c: ['#7C3AED', '#EC4899', '#06B6D4'][i % 3] });
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.shadowBlur = 12; ctx.shadowColor = p.c; ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

  // ============ COUNTERS ============
  const counters = document.querySelectorAll('.counter');
  const runCounter = el => {
    if (el.dataset.done) return; el.dataset.done = 1;
    if (window.countUp && countUp.CountUp) { new countUp.CountUp(el, +el.dataset.target, { duration: 2.2 }).start(); }
    else { const t = +el.dataset.target; let c = 0; const step = t / 60; const i = setInterval(() => { c += step; if (c >= t) { c = t; clearInterval(i); } el.textContent = Math.floor(c); }, 20); }
  };
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && runCounter(e.target)), { threshold: .4 });
  counters.forEach(c => io.observe(c));

  // ============ SERVICES ============
  const services = [
    ['fa-ring', 'Wedding Planning', 'End-to-end luxury weddings, at home or abroad.'],
    ['fa-briefcase', 'Corporate Events', 'Conferences, galas and executive off-sites.'],
    ['fa-cake-candles', 'Birthday Parties', 'Milestone celebrations, curated to perfection.'],
    ['fa-music', 'Concert Management', 'Full-scale stage, sound & artist production.'],
    ['fa-shirt', 'Fashion Shows', 'Runways with cinematic direction & lighting.'],
    ['fa-rocket', 'Product Launches', 'High-impact brand reveals that make headlines.'],
    ['fa-trophy', 'Award Ceremonies', 'Prestigious ceremonies with red-carpet polish.'],
    ['fa-champagne-glasses', 'Private Parties', 'Intimate, exclusive, unforgettable.'],
    ['fa-plane', 'Destination Weddings', 'From Santorini to Rajasthan, we handle it all.'],
    ['fa-fan', 'Decoration', 'Signature florals, drapery and set design.'],
    ['fa-camera', 'Photography', 'Editorial-grade coverage of every moment.'],
    ['fa-video', 'Videography', 'Cinematic films and same-day highlight reels.'],
    ['fa-masks-theater', 'Entertainment', 'DJs, live bands, dancers and performers.'],
    ['fa-tower-broadcast', 'Live Streaming', 'Multi-cam broadcast to a global audience.'],
    ['fa-bullhorn', 'Event Marketing', 'Pre-buzz, PR & post-event storytelling.'],
    ['fa-user-tie', 'VIP Management', 'White-glove hospitality for special guests.']
  ];
  const sg = document.querySelector('.services-grid');
  sg.innerHTML = services.map(([i, t, d], k) =>
    `<div class="service-card" data-aos="fade-up" data-aos-delay="${(k % 4) * 80}"><div class="ico"><i class="fa-solid ${i}"></i></div><h4>${t}</h4><p>${d}</p></div>`
  ).join('');

  // ============ GALLERY / MASONRY ============
  const galleryItems = [
    ['wedding', 'Elegant Rooftop Wedding', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80'],
    ['corporate', 'Global Leadership Summit', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'],
    ['concert', 'Aurora Music Festival', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'],
    ['launch', 'Nova Product Reveal', 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80'],
    ['wedding', 'Chateau Wedding France', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'],
    ['corporate', 'Tech Conference 2025', 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80'],
    ['concert', 'Symphony Under Stars', 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80'],
    ['launch', 'Fashion Brand Launch', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80'],
    ['wedding', 'Beach Ceremony Bali', 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80'],
  ];
  const masonry = document.getElementById('masonry');
  masonry.innerHTML = galleryItems.map(([c, t, u]) =>
    `<div class="masonry-item" data-cat="${c}" data-src="${u}"><img loading="lazy" src="${u}" alt="${t}" /><div class="mi-caption"><span>${c}</span><b>${t}</b></div></div>`
  ).join('');
  document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    const f = c.dataset.filter;
    document.querySelectorAll('.masonry-item').forEach(i => { i.style.display = (f === 'all' || i.dataset.cat === f) ? '' : 'none'; });
  }));
  // Lightbox
  const lb = document.getElementById('lightbox'); const lbImg = document.getElementById('lbImg');
  document.querySelectorAll('.masonry-item').forEach(i => i.addEventListener('click', () => { lbImg.src = i.dataset.src; lb.classList.add('open'); }));
  lb.addEventListener('click', () => lb.classList.remove('open'));

  // ============ VIDEO MODAL ============
  const vm = document.getElementById('videoModal'); const yt = document.getElementById('ytFrame');
  document.getElementById('playBtn').addEventListener('click', () => { yt.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'; vm.classList.add('open'); });
  vm.addEventListener('click', () => { vm.classList.remove('open'); yt.src = ''; });

  // ============ TESTIMONIALS ============
  const testis = [
    ['Sophia Laurent', 'Bride, Paris', 'https://i.pravatar.cc/100?img=47', 'Lumière turned our wedding into pure poetry. Every detail was breathtaking, every guest speechless.'],
    ['Marcus Chen', 'CEO, Northwind', 'https://i.pravatar.cc/100?img=12', 'Our product launch made front pages worldwide. Impeccable execution from concept to curtain call.'],
    ['Isabelle Moreau', 'Fashion Director', 'https://i.pravatar.cc/100?img=32', 'A runway show that felt like cinema. The team\'s creative direction is on another level.'],
    ['James Whitmore', 'Foundation Chair', 'https://i.pravatar.cc/100?img=15', 'Our annual gala raised a record amount. The atmosphere, the flow, the elegance — perfect.'],
  ];
  document.getElementById('testiWrap').innerHTML = testis.map(([n, r, a, q]) =>
    `<div class="swiper-slide"><div class="testi"><div class="stars">${'★'.repeat(5)}</div><p>"${q}"</p><div class="who"><img src="${a}" alt="${n}"/><div><b>${n}</b><small>${r}</small></div></div></div></div>`
  ).join('');
  if (window.Swiper) new Swiper('.testimonial-swiper', {
    slidesPerView: 1, spaceBetween: 24, loop: true, autoplay: { delay: 5000 },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }
  });

  // ============ TEAM ============
  const team = [
    ['Ava Sinclair', 'Creative Director', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80'],
    ['Ethan Rowe', 'Head of Production', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80'],
    ['Nadia Khan', 'Lead Wedding Planner', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80'],
    ['Leo Martinez', 'Brand Experience Lead', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80'],
  ];
  document.getElementById('teamGrid').innerHTML = team.map(([n, r, u]) =>
    `<div class="member" data-aos="fade-up"><img loading="lazy" src="${u}" alt="${n}"/><div class="member-overlay"><b>${n}</b><span>${r}</span><div class="member-socials"><a href="#"><i class="fa-brands fa-instagram"></i></a><a href="#"><i class="fa-brands fa-linkedin-in"></i></a><a href="#"><i class="fa-brands fa-x-twitter"></i></a></div></div></div>`
  ).join('');

  // ============ COUNTDOWN ============
  const target = new Date('2027-01-01T00:00:00').getTime();
  const cdD = document.getElementById('cdD'), cdH = document.getElementById('cdH'), cdM = document.getElementById('cdM'), cdS = document.getElementById('cdS');
  const pad = n => String(n).padStart(2, '0');
  setInterval(() => {
    const d = target - Date.now(); if (d <= 0) return;
    cdD.textContent = pad(Math.floor(d / 86400000));
    cdH.textContent = pad(Math.floor(d / 3600000) % 24);
    cdM.textContent = pad(Math.floor(d / 60000) % 60);
    cdS.textContent = pad(Math.floor(d / 1000) % 60);
  }, 1000);

  // ============ BLOG ============
  const posts = [
    ['Trends', 'Sep 12', 'The 2026 Wedding Aesthetic Guide', 'From candlelit chapels to garden dinners — the mood board of the year.', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80'],
    ['Corporate', 'Aug 28', 'How to Design a Memorable Conference', 'Five principles we use for events that people actually talk about.', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'],
    ['Insider', 'Aug 04', 'Behind The Scenes: Aurora Festival', 'A 72-hour build, 12,000 guests, one unforgettable night.', 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80'],
  ];
  document.getElementById('blogGrid').innerHTML = posts.map(([c, d, t, e, u]) =>
    `<article class="post" data-aos="fade-up"><img loading="lazy" src="${u}" alt="${t}"/><div class="post-body"><div class="post-meta"><span class="cat">${c}</span><span>${d}</span></div><h4>${t}</h4><p>${e}</p></div></article>`
  ).join('');

  // ============ FAQ ============
  const faqs = [
    ['How far in advance should we book?', 'For weddings and large corporate events, 6–12 months is ideal. Smaller events can be turned around in as little as 3 weeks with our concierge service.'],
    ['Do you handle destination events?', 'Absolutely. We\'ve produced events in 24 countries and have trusted vendor networks across Europe, Asia and the Americas.'],
    ['What is included in your packages?', 'Each package includes creative direction, planning, vendor coordination, on-site management and post-event delivery. See the packages section for details.'],
    ['Can you work with our existing vendors?', 'Yes. We collaborate with your team or bring in ours — whichever gives you the best result.'],
    ['How is pricing structured?', 'Fixed-fee packages plus transparent pass-throughs on production costs. No surprises, no hidden markups.'],
  ];
  document.getElementById('faqList').innerHTML = faqs.map(([q, a]) =>
    `<div class="faq-item"><div class="faq-q">${q} <i class="fa-solid fa-plus"></i></div><div class="faq-a">${a}</div></div>`
  ).join('');
  document.querySelectorAll('.faq-item').forEach(f => f.querySelector('.faq-q').addEventListener('click', () => f.classList.toggle('open')));

  // ============ INSTAGRAM FEED ============
  const igImgs = [1519741497674, 1540575467063, 1470229722913, 1511578314322, 1519225421980, 1501281668745];
  document.getElementById('igGrid').innerHTML = igImgs.map(i => `<img loading="lazy" src="https://images.unsplash.com/photo-${i}-611481863552?w=200&q=80" alt="Instagram post"/>`).join('');

  // ============ CONTACT FORM ============
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = fName.value.trim(), em = fEmail.value.trim(), ev = fEvent.value.trim(), m = fMsg.value.trim();
    const msg = document.getElementById('formMsg');
    if (!n || !em || !ev || !m) { msg.style.color = '#EC4899'; msg.textContent = 'Please fill in all fields.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.style.color = '#EC4899'; msg.textContent = 'Please enter a valid email.'; return; }
    msg.style.color = ''; msg.textContent = '✨ Thanks! We\'ll be in touch within 24 hours.';
    form.reset(); toast('Message sent — thank you!'); confetti();
  });

  // ============ TOAST ============
  const toastEl = document.getElementById('toast');
  window.toast = (t) => { toastEl.textContent = t; toastEl.classList.add('show'); setTimeout(() => toastEl.classList.remove('show'), 2600); };

  // ============ CONFETTI ============
  function confetti() {
    const colors = ['#7C3AED', '#EC4899', '#06B6D4', '#F8FAFC'];
    for (let i = 0; i < 80; i++) {
      const d = document.createElement('div');
      d.style.cssText = `position:fixed;top:-10px;left:${Math.random() * 100}vw;width:8px;height:14px;background:${colors[i % 4]};z-index:9999;pointer-events:none;border-radius:2px;transform:rotate(${Math.random() * 360}deg);`;
      document.body.appendChild(d);
      const dur = 2200 + Math.random() * 1800;
      d.animate([{ transform: d.style.transform + ' translateY(0)', opacity: 1 }, { transform: d.style.transform + ` translateY(110vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.22,.61,.36,1)' }).onfinish = () => d.remove();
    }
  }

  // ============ CHAT ============
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  chatToggle.addEventListener('click', () => chatPanel.classList.toggle('open'));

  // ============ MAGNETIC BUTTONS ============
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * .25}px, ${y * .35}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  // ============ TILT ============
  if (window.VanillaTilt) VanillaTilt.init(document.querySelectorAll('.tilt'), { max: 8, speed: 500, glare: true, 'max-glare': .15 });

  // ============ AOS ============
  if (window.AOS) AOS.init({ duration: 900, once: true, offset: 60, easing: 'ease-out-cubic' });

  // ============ GSAP SCROLL EFFECTS ============
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-title').forEach(t => {
      gsap.from(t, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 85%' } });
    });
    gsap.to('.blob-1', { x: 100, y: 60, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.blob-2', { x: -80, y: -40, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // ============ HERO PARALLAX (mouse) ============
  const hero = document.querySelector('.hero');
  hero && hero.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - .5) * 20;
    const y = (e.clientY / window.innerHeight - .5) * 20;
    document.querySelectorAll('.hero-float').forEach((el, i) => {
      el.style.transform = `translate(${x * (i + 1) * .3}px, ${y * (i + 1) * .3}px)`;
    });
  });

  // ============ YEAR ============
  document.getElementById('year').textContent = new Date().getFullYear();

})();
