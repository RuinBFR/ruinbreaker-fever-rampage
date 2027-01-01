let ac = null, bgmInt = null, step = 0;

function bootAudio() {
  try {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ac = new AC();
    }
    if (ac && ac.state === 'suspended') ac.resume();
    if (!bgmInt && ac) {
      tone(660, 'square', 0.1, 0.15);
      const melody = [220, 261.6, 329.6, 293.7, 220, 261.6, 392, 329.6];
      bgmInt = setInterval(() => {
        if (typeof mode !== 'undefined' && mode === 'PLAY') {
          const mult = (typeof fon !== 'undefined' && fon) ? 1.25 : 1;
          tone(melody[step % melody.length] * mult, 'square', 0.14, 0.08);
          step++;
        }
      }, 220);
    }
  } catch (e) {}
}

document.addEventListener('touchstart', bootAudio, true);
document.addEventListener('click', bootAudio, true);

function tone(freq, type, dur, vol = 0.18, slide = 0) {
  if (!ac) return;
  if (ac.state === 'suspended') ac.resume();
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
  shoot: () => tone(780, 'square', 0.07, 0.12, 260),
  hit: () => tone(320, 'sawtooth', 0.07, 0.14, 120),
  kill: () => tone(440, 'square', 0.14, 0.18, 110),
  fever: () => [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 'square', 0.14, 0.18), i * 50)),
  lvl: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 'square', 0.16, 0.2), i * 65)),
  hurt: () => tone(180, 'sawtooth', 0.2, 0.22, 70),
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 'square', 0.22, 0.22), i * 100))
};
