// Drop upcoming talks and chorus dates once they have passed.
const today = new Date().toLocaleDateString('sv', { timeZone: 'Asia/Tokyo' });
document.querySelectorAll('[data-until]').forEach((el) => {
  if (el.dataset.until < today) el.remove();
});
const shows = document.querySelector('.shows');
if (shows && !shows.querySelector('li')) shows.remove();

// The chord: four voices tuned 6:7:8:10. Bass on the fifth, baritone on the seventh, lead on the root, tenor on the third.
const chord = document.querySelector('.chord');
const Audio = window.AudioContext || window.webkitAudioContext;
if (chord && Audio) {
  chord.hidden = false;
  const play = chord.querySelector('.play');
  const parts = [...chord.querySelectorAll('.part')];
  const UNIT = 233.08 / 8; // lead on B flat 3
  let ctx = null;
  let master = null;
  let gains = [];
  let timer = 0;

  const on = (b) => b.getAttribute('aria-pressed') === 'true';

  function start() {
    ctx = ctx || new Audio();
    ctx.resume();
    master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 0.25);
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 1400;
    soft.connect(master).connect(ctx.destination);
    gains = parts.map((b) => {
      const g = ctx.createGain();
      g.gain.value = on(b) ? 1 : 0;
      const o = ctx.createOscillator();
      o.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, 0.6, 0.45, 0.25, 0.14, 0.08, 0.05, 0.03])));
      o.frequency.value = UNIT * b.dataset.ratio;
      o.connect(g).connect(soft);
      o.start();
      g.osc = o;
      return g;
    });
    play.textContent = play.dataset.stop;
    chord.classList.add('on');
    timer = setTimeout(stop, 12000);
  }

  function stop() {
    clearTimeout(timer);
    const end = ctx.currentTime + 0.3;
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    gains.forEach((g) => g.osc.stop(end));
    gains = [];
    play.textContent = play.dataset.play;
    chord.classList.remove('on');
  }

  play.addEventListener('click', () => (gains.length ? stop() : start()));
  parts.forEach((b, i) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', String(!on(b)));
    if (gains.length) gains[i].gain.setTargetAtTime(on(b) ? 1 : 0, ctx.currentTime, 0.05);
    else start();
  }));
}

// Load Instagram's own embed only when the chorus section is close. If it is blocked, the link stays.
const insta = document.querySelector('[data-insta]');
if (insta && 'IntersectionObserver' in window) {
  new IntersectionObserver((entries, seen) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.body.append(script);
  }, { rootMargin: '600px' }).observe(insta);
}
