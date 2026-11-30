/* Pawsome Live – shared live state between the OBS control dock and the overlays.
   Everything lives in this browser's localStorage (OBS shares it between docks and browser sources),
   and resets itself each new day. */
(function(){
  const KEY = 'pawsomeLive';
  const today = () => new Date().toISOString().slice(0,10);
  const blank = () => ({day: today(), current: -1, done: [], hidden: [], spins: 0, spinAt: 0, winners: [], winnerAt: 0});
  const PL = window.PawsomeLive = {};

  PL.get = function(){
    let s; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){ s = null; }
    if (!s || s.day !== today()) s = blank();
    return s;
  };
  PL.set = function(fn){
    const s = PL.get(); fn(s);
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){}
    return s;
  };
  PL.reset = function(){ try { localStorage.setItem(KEY, JSON.stringify(blank())); } catch(e){} };

  // Tonight's draws done live (autodraws and instant wins are left out), in site order
  PL.draws = function(){
    return (window.PAWSOME_TONIGHT || []).filter(d => d.live !== false && !/instant win/i.test(d.title));
  };
  // Visible draw list, current draw and the next one
  PL.view = function(s){
    const all = PL.draws(), list = all.map((d,i) => ({...d, i})).filter(d => !s.hidden.includes(d.i));
    const pos = list.findIndex(d => d.i === s.current);
    const next = list.slice(pos + 1).find(d => !s.done.includes(d.i));
    return {list, now: pos >= 0 ? list[pos] : null, next: next || null, n: pos + 1, total: list.length};
  };

  // Call cb(state) whenever anything changes (polls, so it works across OBS docks and sources)
  PL.watch = function(cb, ms){
    let last = '';
    const tick = () => { const s = PL.get(), j = JSON.stringify(s); if (j !== last){ const prev = last ? JSON.parse(last) : null; last = j; cb(s, prev); } };
    tick(); setInterval(tick, ms || 400);
    addEventListener('storage', tick);
  };
})();
