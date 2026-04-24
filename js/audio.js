// 8-bit Sound Effects using Web Audio API
const Audio8Bit = (() => {
  let ctx;
  const getCtx = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  };

  function play(freq, duration = 0.1, type = 'square', vol = 0.15) {
    const c = getCtx();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, c.currentTime);
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
    o.connect(g);
    g.connect(c.destination);
    o.start();
    o.stop(c.currentTime + duration);
  }

  function coin() {
    play(987.77, 0.05); setTimeout(() => play(1318.5, 0.15), 50);
  }
  function jump() {
    const c = getCtx(), o = c.createOscillator(), g = c.createGain();
    o.type = 'square'; g.gain.setValueAtTime(0.15, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.2);
    o.frequency.setValueAtTime(200, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(600, c.currentTime + 0.15);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.2);
  }
  function powerUp() {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => play(f, 0.12), i * 80));
  }
  function hit() { play(120, 0.15, 'sawtooth', 0.2); }
  function oneUp() {
    [660, 880, 1100, 880, 1100, 1320].forEach((f, i) => setTimeout(() => play(f, 0.08), i * 60));
  }
  function star() {
    [1047, 1175, 1319, 1397, 1568, 1760, 1976, 2093].forEach((f, i) =>
      setTimeout(() => play(f, 0.06, 'square', 0.1), i * 50));
  }
  function hover() { play(440, 0.03, 'square', 0.05); }
  function gameOver() {
    [392, 330, 262, 220, 175, 147].forEach((f, i) => setTimeout(() => play(f, 0.25, 'triangle', 0.2), i * 200));
  }
  function konami() {
    const notes = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319, 1397, 1568];
    notes.forEach((f, i) => setTimeout(() => play(f, 0.1, 'square', 0.12), i * 70));
    setTimeout(() => { [1568, 1319, 1568, 2093].forEach((f, i) => setTimeout(() => play(f, 0.2), i * 150)); }, notes.length * 70);
  }

  return { coin, jump, powerUp, hit, oneUp, star, hover, gameOver, konami };
})();
