/* Pawsome Live – shared helpers */
(function(){
  const P = window.Pawsome = {};
  const q = new URLSearchParams(location.search);
  P.param = (k, d) => q.has(k) ? q.get(k) : d;

  // Countdown that starts when the page loads (OBS: tick "Refresh browser when scene becomes active")
  P.countdown = function(el, minutes, onEnd){
    const end = Date.now() + minutes * 60000;
    let done = false;
    function tick(){
      const left = Math.max(0, end - Date.now());
      const s = Math.ceil(left / 1000);
      el.textContent = String(Math.floor(s / 60)).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0');
      if (s <= 30) el.classList.add('pulse');
      if (left <= 0 && !done){ done = true; onEnd && onEnd(); return; }
      if (!done) requestAnimationFrame(() => setTimeout(tick, 200));
    }
    tick();
  };

  // Cycles child <span>s of a .rotator
  P.rotate = function(el, ms){
    const items = [...el.children]; let i = 0;
    items[0] && items[0].classList.add('on');
    if (items.length < 2) return;
    setInterval(() => { items[i].classList.remove('on'); i = (i + 1) % items.length; items[i].classList.add('on'); }, ms || 4500);
  };

  // Winners shuffled, alternating people and dogs so every screen shows a mix
  P.mixed = function(){
    const all = (window.PAWSOME_WINNERS || []).slice().sort(() => Math.random() - .5);
    const ppl = all.filter(w => w.kind === 'person'), dogs = all.filter(w => w.kind !== 'person'), out = [];
    while (ppl.length || dogs.length){ if (ppl.length) out.push(ppl.shift()); if (dogs.length) out.push(dogs.shift()); }
    return out;
  };

  // Builds a scrolling winners reel into a .reel element
  P.reel = function(el, width){
    const list = P.mixed();
    const track = document.createElement('div'); track.className = 'track';
    const card = w => `<figure class="polaroid" style="width:${width||210}px"><img src="${w.img}" alt=""><figcaption>${w.name}<b>${w.prize}</b></figcaption></figure>`;
    track.innerHTML = list.map(card).join('') + list.map(card).join(''); // doubled for seamless loop
    el.appendChild(track);
  };

  // Snow: on automatically in December, ?xmas=1 forces on, ?xmas=0 forces off
  P.snow = function(){
    const x = P.param('xmas', null);
    const on = x === '1' || (x === null && !window.PAWSOME_NOSNOW && new Date().getMonth() === 11);
    if (!on) return;
    for (let i = 0; i < 45; i++){
      const f = document.createElement('div'); f.className = 'flake'; f.textContent = i % 3 ? '❄' : '•';
      f.style.left = (Math.random() * 1920) + 'px';
      f.style.fontSize = (14 + Math.random() * 26) + 'px';
      f.style.opacity = .5 + Math.random() * .5;
      f.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      f.style.animationDuration = (9 + Math.random() * 12) + 's';
      f.style.animationDelay = (-Math.random() * 20) + 's';
      document.body.appendChild(f);
    }
  };

  // Confetti burst
  P.confetti = function(n){
    const cols = ['#EC2D8C','#F368A5','#FFD34E','#ffffff','#FFC4DE','#7ED6F5'];
    for (let i = 0; i < (n || 160); i++){
      const c = document.createElement('div'); c.className = 'confetti';
      c.style.left = (Math.random() * 1920) + 'px';
      c.style.background = cols[i % cols.length];
      c.style.setProperty('--dx', (Math.random() * 400 - 200) + 'px');
      c.style.setProperty('--r', (Math.random() * 1440 - 720) + 'deg');
      c.style.animationDuration = (2.2 + Math.random() * 2.4) + 's';
      c.style.animationDelay = (Math.random() * .9) + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6000);
    }
  };

  // Scrolling "tonight's draws" list
  P.ticker = function(el){
    const list = window.PAWSOME_TONIGHT || [];
    if (!list.length){ el.style.display = 'none'; return; }
    const row = list.map(c => `<span class="item">${c.title}<b>${c.price}</b></span>`).join('');
    el.querySelector('.win').innerHTML = `<div class="track" style="--speed:${list.length * 6}s">${row}${row}</div>`;
  };

  // Previewing in a normal browser window: shrink the 1920x1080 canvas to fit. (OBS at 1920x1080 is untouched.)
  function fit(){
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    document.body.style.transformOrigin = '0 0';
    document.body.style.transform = s < 0.999 ? `scale(${s})` : '';
  }
  addEventListener('resize', fit);

  document.addEventListener('DOMContentLoaded', () => { P.snow(); fit(); });
})();
