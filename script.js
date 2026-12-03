/* ===== Srividhya S — interactions ===== */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ✏️ 1. PROJECT DATA — edit, add or remove items here.
     type: 'project' | 'hackathon'. Add photos in images: [{src, title, caption}] */
  const items = [
    { id: 'p1', type: 'project', tag: 'Project 01', cat: 'Opened electrical items', emoji: '🔌', c1: '#ff7eb6', c2: '#a78bfa',
      title: 'Opened Electrical Items',
      desc: 'Five everyday electrical items opened, studied and labelled. Tap to explore all five.',
      tagline: 'Five items opened up to understand how they work inside. Tap an item to see its photos and a short explanation.',
      images: [{ src: 'images/project_1/clampmeter-1.jpeg', fb: 'images/clampmeter-1.jpeg' }],
      subitems: [
        { title: 'Digital Clamp Meter', cat: 'Item 1', emoji: '🔌',
          images: [
            { src: 'images/project_1/clampmeter-1.jpeg', fb: 'images/clampmeter-1.jpeg', title: 'Both halves opened', caption: 'The yellow jaw half (left) and the main board half (right), with the wrist strap still attached.' },
            { src: 'images/project_1/clampmeter-2.jpeg', fb: 'images/clampmeter-2.jpeg', title: 'Main board and jaw side', caption: 'The M266 green PCB with the buzzer, controller chip, battery clip and input sockets, next to the jaw with its spring and red wires.' },
            { src: 'images/project_1/clampmeter-3.jpeg', fb: 'images/clampmeter-3.jpeg', title: 'Battery and screws removed', caption: 'The 9V battery and the four case screws taken out before opening the housing.' }],
          brief: 'A clamp meter measures electric current without cutting the wire. The yellow jaw clamps around one wire and picks up the magnetic field made by the current. A small signal travels through the red wires to the main board, where the black controller chip converts it into a digital reading. The same board also measures voltage and resistance through the red and black input sockets. A 9V battery powers it, and a buzzer gives a beep for continuity testing.',
          parts: [
            ['Jaw and trigger', 'Opens to clamp around a wire; a spring closes it again.'],
            ['Current sensor wires', 'Red wires with a white connector carry the sensor signal to the board.'],
            ['Main PCB (M266)', 'Holds all the electronics of the meter.'],
            ['Controller chip (black blob)', 'Converts the analog signal into the digital reading.'],
            ['Buzzer', 'Gives the beep for continuity testing.'],
            ['Input sockets', 'Red and black sockets for the test leads (the black one is common).'],
            ['9V battery and clip', 'Powers the whole meter.'],
            ['Hold button and display holder', 'Freezes a reading; the black box holds the LCD window.']] },
        { title: 'LED TV', cat: 'Item 2', emoji: '📺',
          images: [
            { src: 'images/project_1/tv-mainboard.jpeg', fb: 'images/tv-mainboard.jpeg', title: 'TV main board', caption: 'Main board marked SP5D221.7 with the processor under a heatsink, HDMI and AV ports and the ribbon cable to the other boards.' },
            { src: 'images/project_1/tv-powerboard.jpeg', fb: 'images/tv-powerboard.jpeg', title: 'Power supply and LED driver boards', caption: 'Power boards marked PW.A100W2.771 with capacitors, transformers, heatsinks and the HOT and COLD sections.' },
            { src: 'images/project_1/tv-speakers.jpeg', fb: 'images/tv-speakers.jpeg', title: 'TV speakers', caption: 'Removed speaker enclosures and drivers, with the label showing 6 ohm, 10 W.' },
            { src: 'images/project_1/tv-tcon.jpeg', fb: 'images/tv-tcon.jpeg', title: 'T-con board', caption: 'Timing controller board model HF500QUB-F20 with the flat cables that go to the panel.' }],
          brief: 'An LED TV is built from a few separate boards. The power supply board turns mains AC into low DC voltages and drives the LED backlight. The main board is the brain: its processor decodes the signal from the HDMI, AV and antenna inputs and sends the picture to the T-con board. The T-con (timing controller) converts that data into timed signals for the screen panel through the flat ribbon cables, while the speakers play the sound.',
          parts: [
            ['Main board', 'Processor under a heatsink, memory chips, HDMI and AV input ports and connectors to the other boards.'],
            ['Power supply and LED driver board', 'Fuse, filter coil, large electrolytic capacitors, transformer and heatsinks that make the DC voltages and power the backlight.'],
            ['HOT and COLD marking', 'HOT is the mains-connected side (dangerous); COLD is the isolated low-voltage side.'],
            ['T-con board', 'Timing controller chip that sends the picture data to the panel through flat flexible cables.'],
            ['Flat ribbon cables', 'Carry data and power between the boards and the display panel.'],
            ['Speakers', 'Two enclosures and two small drivers; the label shows 6 ohm, 10 W.']] },
        { title: 'Air Conditioner (wiring terminal)', cat: 'Item 3', emoji: '❄️',
          images: [
            { src: 'images/project_1/ac-terminal.jpeg', fb: 'images/ac-terminal.jpeg', title: 'Terminal block and control board', caption: 'Terminal block labelled L, N, 1, 2, 3 with colour-coded wires, the control board and the small motor.' }],
          brief: 'This is the wiring section of an air conditioner. The terminal block labelled L, N, 1, 2 and 3 is where the mains supply and the interconnecting wires are screwed in. L is live and N is neutral, while 1, 2 and 3 connect the wiring that goes to the other unit; the green-yellow wire is the earth. Insulated crimped lugs, colour-coded wires and PVC sleeves keep every connection safe. Next to it, the control board with connectors and a small stepper motor handle the control signals and the movement of the air flap.',
          parts: [
            ['Terminal block (L, N, 1, 2, 3)', 'Screw terminals where the power and connecting wires are fixed.'],
            ['Colour-coded wires', 'Red, black and white carry current and signals; green-yellow is the earth wire.'],
            ['Insulated crimp lugs', 'Blue covered connectors that hold wire ends securely and prevent shorts.'],
            ['Control PCB', 'Board with connectors, jumpers, capacitors and diodes that controls the unit.'],
            ['Stepper motor', 'Small grey motor in the white housing that appears to move the air louvre.']] },
        { title: 'Laptop', cat: 'Item 4', emoji: '💻',
          images: [
            { src: 'images/project_1/laptop_1.jpeg', fb: 'images/laptop_1.jpeg', title: 'Laptop internal overview', caption: 'Internal components layout including battery cell, cooling fans, and motherboard.' },
            { src: 'images/project_1/laptop_2.jpeg', fb: 'images/laptop_2.jpeg', title: 'Motherboard layout', caption: 'Detailed close-up of the integrated circuit chips and power delivery components.' },
            { src: 'images/project_1/laptop_3.jpeg', fb: 'images/laptop_3.jpeg', title: 'Battery pack', caption: 'Rechargeable lithium-ion battery pack supplying stable DC power.' },
            { src: 'images/project_1/laptop_4.jpeg', fb: 'images/laptop_4.jpeg', title: 'Cooling system', caption: 'Copper heat pipes and fan assembly designed to dissipate heat from the CPU and GPU.' },
            { src: 'images/project_1/laptop_5.jpeg', fb: 'images/laptop_5.jpeg', title: 'Storage & RAM slots', caption: 'Memory slots and solid-state storage module interface.' },
            { src: 'images/project_1/laptop_6.jpeg', fb: 'images/laptop_6.jpeg', title: 'I/O ports and connectors', caption: 'Daughter boards and ribbon cable connections for USB and audio ports.' },
            { src: 'images/project_1/laptop_7.jpeg', fb: 'images/laptop_7.jpeg', title: 'Hinge and chassis frame', caption: 'Sturdy structural chassis providing mechanical support for the display hinge.' },
            { src: 'images/project_1/laptop_motherboard_labelled_v2.jpeg', fb: 'images/laptop_motherboard_labelled_v2.jpeg', title: 'Annotated Motherboard', caption: 'Fully labelled view highlighting key chips, controller hubs, and power regulation zones.' }],
          brief: 'A laptop integrates computing power, display output, and power management into a portable form factor. The main motherboard holds the central processing unit (CPU), memory (RAM), and storage controller, while copper heat pipes and fans channel thermal energy away from high-performance chips. A rechargeable lithium-ion battery provides untethered mobile operation, and flexible ribbon data lines connect auxiliary inputs like the keyboard, trackpad, and external ports.',
          parts: [
            ['Motherboard', 'The central PCB holding the chipset, processor, and system memory.'],
            ['Cooling assembly', 'Copper heat pipes and high-RPM fan to manage thermal dissipation.'],
            ['Lithium-ion Battery', 'Stores chemical energy to provide mobile electrical power.'],
            ['Storage Module', 'Solid-state drive housing the operating system and user files.'],
            ['RAM slots', 'Memory modules providing high-speed volatile workspace for active programs.'],
            ['I/O Interface cards', 'Daughter boards supporting external ports like USB, HDMI, and audio jacks.']] },
        { title: 'Keyboard', cat: 'Item 5', emoji: '⌨️',
          images: [
            { src: 'images/project_1/keyboard_1.jpeg', fb: 'images/keyboard_1.jpeg', title: 'Keyboard top layout', caption: 'Full key arrangement and top housing shell.' },
            { src: 'images/project_1/keyboard_2.jpeg', fb: 'images/keyboard_2.jpeg', title: 'Key switches and mechanism', caption: 'Individual key switches underneath the keycaps.' },
            { src: 'images/project_1/keyboard_3.jpeg', fb: 'images/keyboard_3.jpeg', title: 'Internal circuit film', caption: 'Conductive matrix layers responsible for registering keystrokes.' },
            { src: 'images/project_1/keyboard_4.jpeg', fb: 'images/keyboard_4.jpeg', title: 'Keyboard controller PCB', caption: 'Microcontroller chip that processes matrix scans and communicates over USB/Wireless.' },
            { src: 'images/project_1/keyboard_5.jpeg', fb: 'images/keyboard_5.jpeg', title: 'Bottom casing structure', caption: 'Reinforced plastic inner frame providing structural rigidity.' }],
          brief: 'An electronic keyboard translates physical key presses into digital commands. When a key is pressed, it pushes down against a rubber dome or mechanical switch, closing a circuit contact on the flexible multi-layer membrane film underneath. The internal microcontroller scans this coordinate grid instantly, identifies which key was triggered, and transmits the corresponding data packet to the computer.',
          parts: [
            ['Keycaps & Switches', 'Ergonomic tops and mechanical or dome mechanisms providing tactile feedback.'],
            ['Membrane Circuit Film', 'Flexible plastic sheets printed with conductive carbon tracks forming a matrix grid.'],
            ['Keyboard Controller MCU', 'Dedicated microchip that scans rows and columns to detect electrical closures.'],
            ['Connection Interface', 'USB wiring or wireless transceiver module linking the input data to the host system.']] }
      ] },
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
      <div class="thumb">${it.images[0] ? `<img src="${it.images[0].src}" onerror="this.onerror=null;this.src='${it.images[0].fb || it.images[0].src}'" alt="${it.title}">` : it.emoji}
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
  const imgTag = (im, id = '') => `<img ${id} src="${im.src}" onerror="this.onerror=null;this.src='${im.fb || im.src}'" alt="">`;
  const gal = (imgs, it) => imgs.length ? `
    <div><div class="gal-main" style="--bgimg:url('${imgs[0].src}')">${imgTag(imgs[0], 'id="gmain"')}</div>
      <div class="gal-cap"><b id="gtitle">${imgs[0].title || ''}</b><br><small id="gcap">${imgs[0].caption || ''}</small></div>
      <div class="thumbs">${imgs.map((im, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${imgTag(im)}</button>`).join('')}</div></div>`
    : `<div class="ph" style="--c1:${it.c1};--c2:${it.c2}">${it.emoji}</div>`;
  const bindGal = (imgs) => { const m = $('#gmain'); if (m) m.addEventListener('click', () => openLb(m.currentSrc || m.src)); $$('.thumbs button', mbody).forEach(btn => btn.addEventListener('click', () => {
    const im = imgs[btn.dataset.i], main = $('#gmain');
    main.style.opacity = .2;
    $('.gal-main', mbody).style.setProperty('--bgimg', `url('${im.src}')`);
    setTimeout(() => { main.onerror = () => { main.onerror = null; main.src = im.fb || im.src; }; main.src = im.src; main.style.opacity = 1; }, 160);
    $('#gtitle').textContent = im.title || ''; $('#gcap').textContent = im.caption || '';
    $$('.thumbs button', mbody).forEach(b => b.classList.toggle('on', b === btn));
  })); };
  const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<img alt=""><span>✕ Close</span>'; document.body.appendChild(lb);
  const openLb = (src) => { $('img', lb).src = src; lb.classList.add('show'); };
  lb.addEventListener('click', () => lb.classList.remove('show'));
  const top = () => { $('#sheet').scrollTop = 0; };

  /* Detail view of one of the 5 sub-items */
  const showSub = (it, i) => {
    const s = it.subitems[i];
    mbody.innerHTML = `
      <button class="back" id="back">← Back to all 5 items</button>
      <div><span class="badge">${s.cat}</span><h3 class="subtitle">${s.title}</h3></div>
      ${s.soon ? `<div class="ph" style="--c1:${it.c1};--c2:${it.c2}">${s.emoji}</div><div class="box"><h4>Coming soon</h4><p class="muted">Photos and the explanation for this item will be added here.</p></div>`
      : `${gal(s.images, it)}
         <div class="box"><h4>How it works</h4><p class="muted">${s.brief}</p></div>
         <div class="box"><h4>Parts identified</h4><ul>${s.parts.map(p => `<li><b style="color:#fff">${p[0]}:</b> ${p[1]}</li>`).join('')}</ul></div>`}`;
    if (!s.soon) bindGal(s.images);
    $('#back').addEventListener('click', () => openItem(it.id));
    top();
  };

  const openItem = (id) => {
    const it = items.find(x => x.id === id); if (!it) return;
    mhead.innerHTML = `<span class="badge">${it.tag} · ${it.cat}</span><h2>${it.title}</h2>`;
    if (it.subitems) {
      mbody.innerHTML = `<p class="muted">${it.tagline}</p>
        <div class="subgrid">${it.subitems.map((s, i) => `
          <button class="box subcard ${s.soon ? 'soon' : ''}" data-i="${i}">
            <span class="num">${i + 1}</span>
            <div class="subthumb">${s.images && s.images[0] ? imgTag(s.images[0]) : s.emoji}</div>
            <b>${s.title}</b><small>${s.soon ? 'Coming soon' : 'Tap to open ↗'}</small>
          </button>`).join('')}</div>`;
      $$('.subcard', mbody).forEach(c => c.addEventListener('click', () => showSub(it, +c.dataset.i)));
    } else {
      mbody.innerHTML = `
        <p class="muted">${it.tagline}</p>${gal(it.images, it)}
        <div class="box"><h4>Purpose</h4><p class="muted">${it.objective}</p></div>
        <div class="box"><h4>Key outcomes</h4><ul>${it.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div>
        <div class="specs">${it.specs.map(s => `<div><span>${s.k}</span><b>${s.v}</b></div>`).join('')}</div>`;
      bindGal(it.images);
    }
    modal.classList.add('show'); document.body.style.overflow = 'hidden'; top();
  };
  const closeItem = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
  grid.addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) openItem(c.dataset.id); });
  $('#mclose').addEventListener('click', closeItem);
  modal.addEventListener('click', e => { if (e.target === modal) closeItem(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (lb.classList.contains('show')) lb.classList.remove('show'); else closeItem(); } });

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
