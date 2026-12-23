/* Pawsome Live – Christmas dressing (fairy lights, Santa hats, candy-cane trims, festive wording).
   Add <script src="assets/xmas.js"></script> after pawsome.js on a screen to use it.
   On automatically in December; ?xmas=1 forces it on, ?xmas=0 turns it off (same switch as the snow). */
(function(){
  const q = new URLSearchParams(location.search), x = q.get('xmas');
  const now = new Date();
  if (!(x === '1' || (x === null && now.getMonth() === 11))) return;
  // "Merry Christmas" up to Boxing Day, "Happy New Year" after that
  const greet = (now.getMonth() === 11 && now.getDate() > 26) ? 'Happy New Year' : 'Merry Christmas';
  window.PAWSOME_XMAS_GREETING = greet;

  const css = `
  .xm-lights{position:absolute;left:0;top:0;width:1920px;height:90px;z-index:45;pointer-events:none}
  .xm-bulb{animation:xmtw 1.6s ease-in-out infinite}
  @keyframes xmtw{50%{opacity:.35}}
  .xm-hat{position:absolute;z-index:46;pointer-events:none;transform-origin:50% 90%;animation:pop .8s cubic-bezier(.2,1.6,.4,1) both}
  .polaroid{position:relative}
  .polaroid .xm-hat{width:96px;left:-30px;top:-46px;transform:rotate(-22deg)}
  .xm-cane{border:12px solid transparent!important;
    background:linear-gradient(#fff,#fff) padding-box,repeating-linear-gradient(45deg,#E4213D 0 18px,#fff 18px 36px) border-box!important}
  .xm-cane-pill{border:6px solid transparent;
    background:linear-gradient(#fff,#fff) padding-box,repeating-linear-gradient(45deg,#E4213D 0 12px,#fff 12px 24px) border-box}
  .xm-holly{display:inline-block;width:46px;height:34px;vertical-align:-4px}
  .xm-greet{color:#fff}
  .xm-greet b{font-family:"Luckiest";color:var(--gold);letter-spacing:1px;-webkit-text-stroke:1px var(--hot)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // Santa hat (SVG)
  const HAT = `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 74 C24 34 52 8 86 14 C104 18 110 34 106 50 C100 40 92 36 84 40 C90 52 92 64 96 74 Z" fill="#E4213D"/>
    <path d="M30 70 C40 50 58 30 82 22" stroke="#B5122B" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
    <rect x="8" y="68" width="98" height="24" rx="12" fill="#fff"/>
    <circle cx="106" cy="52" r="13" fill="#fff"/>
    <rect x="8" y="68" width="98" height="24" rx="12" fill="none" stroke="#f1d7e4" stroke-width="2"/>
  </svg>`;
  window.PAWSOME_HAT = HAT;

  // Holly sprig (SVG), used in headings
  const HOLLY = `<svg class="xm-holly" viewBox="0 0 46 34" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 20 C14 6 4 10 2 4 C8 8 10 2 14 6 C16 2 22 8 22 20Z" fill="#1E9E52"/>
    <path d="M24 20 C32 6 42 10 44 4 C38 8 36 2 32 6 C30 2 24 8 24 20Z" fill="#1E9E52"/>
    <circle cx="19" cy="24" r="5.5" fill="#E4213D"/><circle cx="28" cy="24" r="5.5" fill="#E4213D"/><circle cx="23.5" cy="16" r="5.5" fill="#E4213D"/>
    <circle cx="17.5" cy="22.5" r="1.6" fill="#fff" opacity=".7"/></svg>`;
  window.PAWSOME_HOLLY = HOLLY;

  // Fairy lights strung across the top in swags
  function lights(){
    const cols = ['#E4213D','#FFD34E','#1E9E52','#ffffff','#7ED6F5'];
    const swag = 240, sag = 46, per = 5; let wire = '', bulbs = '', n = 0;
    for (let s = 0; s < 1920 / swag; s++){
      const x0 = s * swag, x1 = x0 + swag, cx = x0 + swag / 2;
      wire += `M${x0} 4 Q${cx} ${4 + sag * 2} ${x1} 4 `;
      for (let i = 1; i < per; i++){
        const t = i / per, bx = (1-t)*(1-t)*x0 + 2*(1-t)*t*cx + t*t*x1, by = (1-t)*(1-t)*4 + 2*(1-t)*t*(4 + sag*2) + t*t*4;
        const c = cols[n % cols.length], d = -(n * 0.37 % 1.6).toFixed(2);
        bulbs += `<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${((t - .5) * -50).toFixed(0)})">
          <rect x="-5" y="-2" width="10" height="9" rx="2" fill="#2d5a3c"/>
          <ellipse class="xm-bulb" style="animation-delay:${d}s" cx="0" cy="17" rx="9" ry="13" fill="${c}" filter="url(#xmglow)"/></g>`;
        n++;
      }
    }
    const el = document.createElement('div'); el.className = 'xm-lights';
    el.innerHTML = `<svg width="1920" height="90" viewBox="0 0 1920 90" xmlns="http://www.w3.org/2000/svg">
      <defs><filter id="xmglow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <path d="${wire}" stroke="#2d5a3c" stroke-width="3" fill="none"/>${bulbs}</svg>`;
    document.body.appendChild(el);
  }

  // Santa hat perched on the top-left of an element (works for <img>s too)
  window.PawsomeXmas = {
    hatOn(el, size, dx, dy, rot){
      if (!el) return;
      const place = () => {
        const b = document.body.getBoundingClientRect(), r = el.getBoundingClientRect(), s = b.width / 1920 || 1;
        h.style.left = ((r.left - b.left) / s + (dx || 0)) + 'px';
        h.style.top = ((r.top - b.top) / s + (dy || 0)) + 'px';
      };
      const h = document.createElement('div'); h.className = 'xm-hat';
      h.style.width = (size || 120) + 'px'; h.style.transform = `rotate(${rot || -18}deg)`;
      h.innerHTML = HAT; document.body.appendChild(h);
      place(); setTimeout(place, 900); addEventListener('resize', () => setTimeout(place, 50));
    },
    hatPolaroids(root){
      (root || document).querySelectorAll('.polaroid').forEach(p => {
        if (p.querySelector('.xm-hat')) return;
        const h = document.createElement('div'); h.className = 'xm-hat'; h.innerHTML = HAT; p.appendChild(h);
      });
    }
  };

  document.addEventListener('DOMContentLoaded', lights);
})();
