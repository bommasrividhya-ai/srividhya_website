/* ===== Srividhya S — interactions ===== */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ✏️ 1. PROJECT DATA — edit, add or remove items here.
     type: 'project' | 'hackathon'. Add photos in images: [{src, title, caption}] */
  const items = [
    { id: 'p1', type: 'project', tag: 'Project 01', cat: 'Category', emoji: '🌸', c1: '#ff7eb6', c2: '#a78bfa',
      title: 'Your First Project', desc: 'One or two lines about what this project is and why it matters.',
      tagline: 'A short headline that sums up the project.',
      objective: 'What problem were you solving, or what did you want to learn?',
      outcomes: ['Something you built or achieved.', 'Something you learned along the way.'],
      specs: [{ k: 'Tools', v: 'HTML, CSS, JavaScript' }, { k: 'Duration', v: '2 weeks' }],
      images: [] /* e.g. [{src:'photo1.jpg', title:'Prototype', caption:'First working version.'}] */ },
    { id: 'p2', type: 'project', tag: 'Project 02', cat: 'Category', emoji: '🔭', c1: '#5eead4', c2: '#a78bfa',
      title: 'Your Second Project', desc: 'Describe it briefly. Keep it simple and specific.',
      tagline: 'Another short, catchy headline.',
      objective: 'Explain the goal in a sentence or two.',
      outcomes: ['Key result or feature.', 'Skill you picked up.'],
      specs: [{ k: 'Tools', v: 'Python' }, { k: 'Role', v: 'Solo' }], images: [] },
    { id: 'h1', type: 'hackathon', tag: 'Hackathon', cat: 'Team event', emoji: '⚡', c1: '#ffb48a', c2: '#ff7eb6',
      title: 'Hackathon Name', desc: 'What the challenge was and what your team built.',
      tagline: 'Built in a weekend, with a great team.',
      objective: 'Describe the problem statement and your idea.',
      outcomes: ['What your team delivered.', 'What you took away from it.'],
      specs: [{ k: 'Event', v: 'Event name' }, { k: 'Duration', v: '24 hours' }], images: [] },
    { id: 'h2', type: 'hackathon', tag: 'Hackathon', cat: 'Innovation', emoji: '🤖', c1: '#a78bfa', c2: '#5eead4',
      title: 'Another Hackathon', desc: 'A line or two about this event and your contribution.',
      tagline: 'Turning a rough idea into a working demo.',
      objective: 'What was the goal of this sprint?',
      outcomes: ['Outcome one.', 'Outcome two.'],
      specs: [{ k: 'Focus', v: 'Your area' }, { k: 'Team', v: '4 members' }], images: [] }
  ];

  /* ✏️ 2. Rotating words in the hero */
  const words = ['learner', 'builder', 'dreamer', 'problem-solver', 'creator'];

  /* ---------- Nav, progress bar, mobile menu ---------- */
  const nav = $('#nav'), bar = $('#bar'), burger = $('#burger'), links = $('#links');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight || 1)})`;
    nav.classList.toggle('scrolled', scrollY > 30);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => { burger.classList.toggle('open'); links.classList.toggle('open'); });
  $$('a', links).forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); links.classList.remove('open'); }));

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  const observe = () => $$('.rv:not(.in)').forEach(el => io.observe(el));

  /* ---------- Typing effect ---------- */
  const typeEl = $('#type');
  let wi = 0, ci = 0, del = false;
  (function tick() {
    const w = words[wi];
    ci += del ? -1 : 1;
    typeEl.textContent = w.slice(0, ci);
    let t = del ? 55 : 110;
    if (!del && ci === w.length) { del = true; t = 1500; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; t = 350; }
    setTimeout(tick, reduce ? 99999 : t);
  })();
  if (reduce) typeEl.textContent = words[0];

  /* ---------- Marquee: duplicate content for a seamless loop ---------- */
  const track = $('#track'); track.innerHTML += track.innerHTML;

  /* ---------- Cursor spotlight ---------- */
  const spot = $('#spot');
  let sx = innerWidth / 2, sy = innerHeight / 2, px = sx, py = sy;
  addEventListener('pointermove', e => { sx = e.clientX; sy = e.clientY; });
  (function follow() {
    px += (sx - px) * 0.12; py += (sy - py) * 0.12;
    spot.style.transform = `translate(${px}px,${py}px)`;
    requestAnimationFrame(follow);
  })();

  /* ---------- Card tilt + glow ---------- */
  const tilt = (el) => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  };

  /* ---------- Render project cards ---------- */
  const grid = $('#grid');
  grid.innerHTML = items.map((it, i) => `
    <article class="card tilt proj rv" data-type="${it.type}" data-id="${it.id}" style="--c1:${it.c1};--c2:${it.c2};transition-delay:${i * 80}ms">
      <div class="thumb">${it.images[0] ? `<img src="${it.images[0].src}" alt="${it.title}">` : it.emoji}
        <span class="tag">${it.type === 'project' ? 'Project' : 'Hackathon'}</span></div>
      <div class="meta"><b>${it.tag}</b><span>${it.cat}</span></div>
      <h3>${it.title}</h3><p>${it.desc}</p>
      <div class="more">Open details ↗</div>
    </article>`).join('');
  $$('.tilt').forEach(tilt);
  observe();

  /* ---------- Filter chips ---------- */
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.toggle('on', c === b));
    $$('.proj').forEach(p => p.classList.toggle('hide', b.dataset.f !== 'all' && p.dataset.type !== b.dataset.f));
  });
  if (location.hash === '#hackathons') $('[data-f="hackathon"]').click();

  /* ---------- Modal with gallery ---------- */
  const modal = $('#modal'), mhead = $('#mhead'), mbody = $('#mbody');
  const openItem = (id) => {
    const it = items.find(x => x.id === id); if (!it) return;
    mhead.innerHTML = `<span class="badge">${it.tag} · ${it.cat}</span><h2>${it.title}</h2>`;
    const gallery = it.images.length ? `
      <div><div class="gal-main"><img id="gmain" src="${it.images[0].src}" alt="">
        <div class="gal-cap"><b id="gtitle">${it.images[0].title || ''}</b><br><small id="gcap">${it.images[0].caption || ''}</small></div></div>
        <div class="thumbs">${it.images.map((im, i) => `<button class="${i ? '' : 'on'}" data-i="${i}"><img src="${im.src}" alt=""></button>`).join('')}</div></div>`
      : `<div class="ph" style="--c1:${it.c1};--c2:${it.c2}">${it.emoji}</div>`;
    mbody.innerHTML = `
      <p class="muted">${it.tagline}</p>${gallery}
      <div class="box"><h4>Purpose</h4><p class="muted">${it.objective}</p></div>
      <div class="box"><h4>Key outcomes</h4><ul>${it.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div>
      <div class="specs">${it.specs.map(s => `<div><span>${s.k}</span><b>${s.v}</b></div>`).join('')}</div>`;
    $$('.thumbs button', mbody).forEach(btn => btn.addEventListener('click', () => {
      const im = it.images[btn.dataset.i], main = $('#gmain');
      main.style.opacity = .2;
      setTimeout(() => { main.src = im.src; main.style.opacity = 1; }, 160);
      $('#gtitle').textContent = im.title || ''; $('#gcap').textContent = im.caption || '';
      $$('.thumbs button', mbody).forEach(b => b.classList.toggle('on', b === btn));
    }));
    modal.classList.add('show'); document.body.style.overflow = 'hidden';
  };
  const closeItem = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
  grid.addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) openItem(c.dataset.id); });
  $('#mclose').addEventListener('click', closeItem);
  modal.addEventListener('click', e => { if (e.target === modal) closeItem(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeItem(); });

  /* ---------- Contact form ---------- */
  const toast = $('#toast');
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    toast.textContent = '✦ Thank you! Your message is on its way to Srividhya.';
    toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3600);
    e.target.reset();
  });

  /* ---------- Constellation background (canvas) ---------- */
  const cv = $('#stars'), ctx = cv.getContext('2d');
  let W, H, dots = [], mx = -999, my = -999;
  const colors = ['255,126,182', '167,139,250', '94,234,212'];
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.min(90, Math.floor(W * H / 14000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.6 + .5, c: colors[Math.floor(Math.random() * 3)], p: Math.random() * 6.28 }));
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  let t = 0;
  (function draw() {
    t += .02; ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1; if (d.y < 0 || d.y > H) d.vy *= -1;
      const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy);
      if (dist < 140) { d.x += dx / dist * 1.2; d.y += dy / dist * 1.2; }
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * (1 + .3 * Math.sin(t + d.p)), 0, 6.28);
      ctx.fillStyle = `rgba(${d.c},.85)`; ctx.fill();
    }
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) { ctx.strokeStyle = `rgba(${a.c},${(1 - dist / 130) * .35})`; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    if (!reduce) requestAnimationFrame(draw);
  })();
});
