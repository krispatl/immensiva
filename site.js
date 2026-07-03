// IMMENSIVA 2026–2027 — shared behaviour
(function(){
  // scroll progress
  const bar = document.querySelector('.scroll-progress');
  if (bar) {
    addEventListener('scroll', () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
      bar.style.width = p + '%';
    }, { passive: true });
  }

  // mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) toggle.addEventListener('click', () => links.classList.toggle('open'));

  // scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // accordions (programme) + project cards
  document.querySelectorAll('.acc-head').forEach(h =>
    h.addEventListener('click', () => h.parentElement.classList.toggle('open')));
  document.querySelectorAll('.proj-head').forEach(h =>
    h.addEventListener('click', () => h.parentElement.classList.toggle('open')));

  // project filters
  const fb = document.querySelector('.filterbar');
  if (fb) {
    fb.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      fb.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const f = b.dataset.f;
      document.querySelectorAll('.proj').forEach(p => {
        p.style.display = (f === 'all' || p.dataset.season === f) ? '' : 'none';
      });
    }));
  }

  // constellation hero (index only)
  const cv = document.getElementById('stars');
  if (!cv) return;
  const tip = document.querySelector('.constel-tip');
  const ctx = cv.getContext('2d');
  const NAMES = [
    ["01","When Brooklyn Was Queer"],["02","800 Días"],["03","The Burner Boys"],
    ["04","Team Rat Penat"],["05","Ancient Future Underwater"],["06","Totems of Hope"],
    ["07","Imaginary Lines"],["08","Katábasis"],["09","Feu Bleu"],["10","Neonature Earth"],
    ["11","Jeru Tha Damaja"],["12","Sound Mapping Barcelona"],["13","Digital Monuments"],["14","Uku Pacha"]
  ];
  let W, H, nodes = [], dust = [], mouse = { x: -999, y: -999 }, hover = -1;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function seed(i, n) { // deterministic pseudo-random
    const s = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function layout() {
    W = cv.width = cv.offsetWidth * devicePixelRatio;
    H = cv.height = cv.offsetHeight * devicePixelRatio;
    nodes = NAMES.map((nm, i) => {
      const col = i % 7, row = Math.floor(i / 7);
      return {
        x: (0.09 + col * 0.135 + (seed(i,1) - .5) * 0.06) * W,
        y: (0.24 + row * 0.42 + (seed(i,2) - .5) * 0.14) * H,
        r: (i % 3 ? 3.4 : 4.6) * devicePixelRatio,
        ph: seed(i,3) * Math.PI * 2, nm
      };
    });
    dust = Array.from({ length: 160 }, (_, i) => ({
      x: seed(i,4) * W, y: seed(i,5) * H, r: (seed(i,6) * 1.1 + .3) * devicePixelRatio, a: seed(i,7) * .5 + .1
    }));
  }
  const LINKS = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[0,7],[3,10],[6,13],[2,9]];

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    // dust
    dust.forEach(d => { ctx.globalAlpha = d.a; ctx.fillStyle = '#8a8a96'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); });
    ctx.globalAlpha = 1;
    // links
    ctx.strokeStyle = 'rgba(232,24,90,.22)'; ctx.lineWidth = devicePixelRatio;
    LINKS.forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
    });
    // nodes
    hover = -1;
    nodes.forEach((n, i) => {
      const tw = reduced ? 1 : (0.72 + 0.28 * Math.sin(t / 900 + n.ph));
      const dx = mouse.x - n.x, dy = mouse.y - n.y;
      const near = Math.hypot(dx, dy) < 30 * devicePixelRatio;
      if (near) hover = i;
      const r = n.r * (near ? 1.7 : 1) * tw;
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4.5);
      g.addColorStop(0, 'rgba(232,24,90,.9)'); g.addColorStop(1, 'rgba(232,24,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, r * 4.5, 0, 7); ctx.fill();
      ctx.fillStyle = near ? '#FF2D6F' : '#F4F2EE';
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill();
    });
    cv.style.cursor = hover >= 0 ? 'pointer' : 'default';
    if (tip) {
      if (hover >= 0) {
        tip.textContent = nodes[hover].nm[0] + ' · ' + nodes[hover].nm[1];
        tip.style.left = nodes[hover].x / devicePixelRatio + 'px';
        tip.style.top = nodes[hover].y / devicePixelRatio + 'px';
        tip.style.opacity = 1;
      } else tip.style.opacity = 0;
    }
    if (!reduced) requestAnimationFrame(draw);
  }
  cv.addEventListener('mousemove', e => {
    const r = cv.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * devicePixelRatio;
    mouse.y = (e.clientY - r.top) * devicePixelRatio;
    if (reduced) draw(0);
  });
  cv.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; if (reduced) draw(0); });
  cv.addEventListener('click', () => {
    if (hover >= 0) location.href = 'projects.html#p' + nodes[hover].nm[0];
  });
  addEventListener('resize', () => { layout(); if (reduced) draw(0); });
  layout();
  reduced ? draw(0) : requestAnimationFrame(draw);
})();

// open project card when arriving via #pNN
addEventListener('DOMContentLoaded', () => {
  if (location.hash.startsWith('#p')) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) { el.classList.add('open'); setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150); }
  }
});
