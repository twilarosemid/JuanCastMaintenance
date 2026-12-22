// Workshop sounds made with the Web Audio API, so there are no audio files.
let ctx, step = 0;

function audio() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  return ctx;
}

function envelope(start, length, volume) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(volume, start + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, start + length);
  g.connect(ctx.destination);
  return g;
}

function tone(type, freq, start, length, volume) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  o.connect(envelope(start, length, volume));
  o.start(start);
  o.stop(start + length);
  return o;
}

function drill() {
  const t = ctx.currentTime;
  [0, 0.45].forEach((delay) => {
    const o = tone('sawtooth', 90, t + delay, 0.35, 0.12);
    o.frequency.exponentialRampToValueAtTime(320, t + delay + 0.12);
    o.frequency.exponentialRampToValueAtTime(240, t + delay + 0.35);
  });
}

function ratchet() {
  const t = ctx.currentTime;
  for (let i = 0; i < 9; i++) {
    tone('square', 1700 + (i % 2) * 300, t + i * 0.07, 0.025, 0.08);
  }
}

function hammer() {
  const t = ctx.currentTime;
  [0, 0.3, 0.6].forEach((delay) => {
    tone('triangle', 180, t + delay, 0.1, 0.3);
    tone('sine', 2150, t + delay, 0.22, 0.09);
    tone('sine', 3420, t + delay, 0.15, 0.05);
  });
}

const sounds = [drill, ratchet, hammer];
// Starts the loop right away. If the browser blocks autoplay,
// the first click, tap or key press anywhere starts it.
export function startSounds() {
  audio();

  const playNext = () => {
    // Skip while blocked or hidden, so sounds never pile up.
    if (ctx.state === 'running' && !document.hidden) sounds[step++ % sounds.length]();
  };

  const events = ['click', 'touchend', 'keydown'];
  const stopListening = () => events.forEach((e) => window.removeEventListener(e, unlock));
  const unlock = () => ctx.resume().then(() => { stopListening(); playNext(); });

  events.forEach((e) => window.addEventListener(e, unlock));
  if (ctx.state === 'running') playNext();
  const timer = setInterval(playNext, 1600);

  return () => { clearInterval(timer); stopListening(); };
}
