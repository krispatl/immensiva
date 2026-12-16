// Trace the two halves of the interlocked M, then resolve into the archive wordmark.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (location.hash || reduced.matches || navigator.connection?.saveData) return;
  try {
    if (sessionStorage.getItem('immensiva.intro')) return;
    sessionStorage.setItem('immensiva.intro','1');
  } catch { return }

  const opening = document.createElement('button');
  opening.id = 'opening';
  const skip = {ca:'Salta la introducció', en:'Skip intro', es:'Saltar introducción'}[document.documentElement.lang];
  opening.setAttribute('aria-label',skip);
  opening.innerHTML = `<canvas aria-hidden="true"></canvas>
    <img alt="" src="media/immensiva.png" fetchpriority="high">
    <span class="signature">ESPRONCEDA <i></i> BARCELONA</span>
    <span class="bypass">${skip} ↗</span>`;
  const canvas = opening.querySelector('canvas'), ctx = canvas.getContext('2d');
  const logo = opening.querySelector('img');
  if (!ctx) return;
  const events = new AbortController();
  const options = {signal:events.signal, passive:true};
  let w,h,unit,last,frame,sec=.03,closing=false;
  const timeout = setTimeout(close,4500);
  function showHome() {
    if (closing) return;
    closing = true;
    document.documentElement.classList.remove('opening');
    window.dispatchEvent(new Event('immensiva-ready'));
  }
  function close() {
    events.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    opening.remove();
    showHome();
  }
  function resize() {
    w = opening.clientWidth;
    h = opening.clientHeight;
    const ratio = Math.min(devicePixelRatio,2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    // Visible bounds of the 1024 px original are x=18..940, y=22..165.
    unit = Math.min(w * .81, 760, h * 1.22) / 922;
    logo.style.width = 1024*unit+'px';
    logo.style.left = w/2 - 479*unit+'px';
    logo.style.top = h/2 - 94*unit+'px';
  }
  const ramp = (t,a,b) => Math.min(1,Math.max(0,(t-a)/(b-a)));
  const ease = x => x*x*(3-2*x);
  const vertices = [[0,-65],[51,15],[101,-65],[101,69]];
  function trace(length, side, glow) {
    let x = 0, y = -65;
    ctx.beginPath();
    ctx.moveTo(x,y);
    for (let i=1;i<vertices.length && length>0;i++) {
      const dx = vertices[i][0]*side-x, dy = vertices[i][1]-y;
      const distance = Math.hypot(dx,dy), ratio = Math.min(1,length/distance);
      x += dx*ratio;
      y += dy*ratio;
      ctx.lineTo(x,y);
      length -= distance;
    }
    ctx.stroke();
    if (!glow) return;
    ctx.beginPath();
    ctx.arc(x,y,2.4,0,Math.PI*2);
    ctx.fill();
    const light = ctx.createRadialGradient(x,y,0,x,y,23);
    light.addColorStop(0,'#fff');
    light.addColorStop(.21,side<0?'#64baff88':'#ff538a88');
    light.addColorStop(1,'#0000');
    ctx.fillStyle = light;
    ctx.fillRect(x-23,y-23,46,46);
  }
  function draw(now) {
    // A cold browser can pause for several frames during its first paint.
    // Bound the step so a stall doesn't cut straight past the drawing.
    sec += Math.min(.065,(now-(last??now))/1000);
    last = now;
    const settle = ease(ramp(sec,.82,1.53));
    const centre = w/2 - 308*unit*settle;
    const size = unit + (Math.min(w,h)*.00179-unit)*(1-settle);
    const reveal = ease(ramp(sec,1.53,2.1));
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = ctx.lineCap = 'round';
    if (sec < 1.84) {
      for (let i=32;i>=0;i--) {
        const depth = i/32;
        const length = 326*ease(ramp(sec,.32*depth,.83+.4*depth));
        if (!length) continue;
        const spread = depth*(1-settle);
        const scale = size * (1+spread*spread*3.1);
        ctx.save();
        ctx.translate(centre, h/2 + spread*size*24);
        ctx.rotate(spread*(.59*Math.cos(2.9*sec)));
        ctx.scale(scale,scale);
        ctx.lineWidth = i===0 ? 2.2+settle*10 : .86/scale;
        ctx.globalAlpha = i===0 ? 1-ease(ramp(sec,1.5,1.78))
          : (.52-.42*depth)*(1-ease(ramp(sec,1.04,1.61)));
        for (const side of [-1,1]) {
          ctx.fillStyle = '#fff';
          ctx.strokeStyle = i===0 ? '#fff' : side<0?'#66acff':'#fa558b';
          trace(length,side,i===0 && sec<1.38);
        }
        ctx.restore();
      }
    }
    logo.style.opacity = ramp(sec,1.5,1.69)*(1-ease(ramp(sec,2.4,2.64)));
    logo.style.clipPath = 'inset(0 '+(72*(1-reveal))+'% 0 0)';
    if (sec < 2.64) frame = requestAnimationFrame(draw);
    else {
      showHome();
      opening.classList.add('leaving');
      opening.addEventListener('transitionend',close,options);
    }
  }
  logo.addEventListener('error',close,options);
  opening.addEventListener('click',close,options);
  for (const event of ['wheel','touchmove','keydown','hashchange','pagehide']) {
    window.addEventListener(event,close,options);
  }
  reduced.addEventListener('change',close,options);
  window.addEventListener('resize',resize,options);
  document.documentElement.classList.add('opening');
  document.body.append(opening);
  resize();
  frame = requestAnimationFrame(draw);
})();
