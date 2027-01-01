let ac = null, bgmInt = null, step = 0;

function unlockAudio() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ac = new AC();
  }
  if (ac && ac.state === 'suspended') {
    ac.resume();
  }
  if (!bgmInt) {
    const bass = [110, 110, 130.8, 146.8, 110, 110, 164.8, 146.8];
    bgmInt = setInterval(() => {
      if (typeof mode !== 'undefined' && mode === 'PLAY') {
        const f = bass[step % bass.length] * (typeof fon !== 'undefined' && fon ? 1.25 : 1);
        tone(f, 'triangle', 0.18, 0.06);
        if (step % 2 === 0) tone(f * 2, 'sine', 0.1, 0.035);
        step++;
      }
    }, 210);
  }
}

window.addEventListener('touchstart', unlockAudio, { passive: true });
window.addEventListener('click', unlockAudio);

function tone(freq, type, dur, vol = 0.12, slide = 0) {
  if (!ac || ac.state !== 'running') return;
  try {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ac.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, ac.currentTime + dur);
    g.gain.setValueAtTime(vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + dur);
  } catch (e) {}
}

window.SFX = {
  shoot: () => tone(520, 'triangle', 0.09, 0.09, 180),
  hit: () => tone(190, 'sawtooth', 0.08, 0.1, 70),
  kill: () => { tone(260, 'square', 0.12, 0.11, 90); tone(130, 'sawtooth', 0.16, 0.12, 45); },
  fever: () => { [330, 440, 554, 659].forEach((f, i) => setTimeout(() => tone(f, 'sawtooth', 0.15, 0.12), i * 55)); },
  lvl: () => { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 'triangle', 0.18, 0.14), i * 70)); },
  hurt: () => tone(110, 'sawtooth', 0.18, 0.15, 45),
  win: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 'triangle', 0.25, 0.15), i * 110)); }
};
