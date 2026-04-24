// Nintendo Retro - Main App
document.addEventListener('DOMContentLoaded', () => {

  // ── Stars Background ──
  const starsEl = document.getElementById('stars');
  if (starsEl) {
    for (let i = 0; i < 60; i++) {
      const s = document.createElement('div');
      s.className = 'star';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 3 + 's';
      s.style.width = s.style.height = (Math.random() * 3 + 2) + 'px';
      starsEl.appendChild(s);
    }
  }

  // ── Clouds ──
  const cloudsEl = document.getElementById('clouds');
  if (cloudsEl) {
    for (let i = 0; i < 5; i++) {
      const c = document.createElement('div');
      c.className = 'cloud';
      c.style.top = (10 + Math.random() * 40) + '%';
      c.style.animationDuration = (18 + Math.random() * 14) + 's';
      c.style.animationDelay = -(Math.random() * 20) + 's';
      c.style.opacity = 0.25 + Math.random() * 0.25;
      c.innerHTML = '☁';
      c.style.fontSize = (24 + Math.random() * 24) + 'px';
      cloudsEl.appendChild(c);
    }
  }

  // ── Console Timeline Horizontal Scroll ──
  const timeline = document.querySelector('.timeline-track');
  if (timeline) {
    let isDown = false, startX, scrollLeft;
    timeline.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - timeline.offsetLeft; scrollLeft = timeline.scrollLeft; timeline.style.cursor = 'grabbing'; });
    timeline.addEventListener('mouseleave', () => { isDown = false; timeline.style.cursor = 'grab'; });
    timeline.addEventListener('mouseup', () => { isDown = false; timeline.style.cursor = 'grab'; });
    timeline.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); timeline.scrollLeft = scrollLeft - (e.pageX - timeline.offsetLeft - startX) * 1.5; });
  }

  // ── Console Cards Sound ──
  document.querySelectorAll('.console-card').forEach(card => {
    card.addEventListener('mouseenter', () => Audio8Bit.hover());
    card.addEventListener('click', () => Audio8Bit.coin());
  });

  // ── Game Cards ──
  document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('mouseenter', () => Audio8Bit.hover());
    card.addEventListener('click', () => Audio8Bit.jump());
  });

  // ── Power-Up Items ──
  document.querySelectorAll('.powerup-item').forEach(item => {
    const type = item.dataset.type;
    item.addEventListener('click', () => {
      item.classList.add('activated');
      if (type === 'mushroom') { Audio8Bit.powerUp(); item.classList.add('bounce'); }
      else if (type === 'star') { Audio8Bit.star(); item.classList.add('twinkle'); }
      else if (type === 'coin') { Audio8Bit.coin(); item.classList.add('spin'); }
      else if (type === 'oneup') { Audio8Bit.oneUp(); item.classList.add('bounce'); }
      else if (type === 'flower') { Audio8Bit.powerUp(); item.classList.add('twinkle'); }
      else if (type === 'feather') { Audio8Bit.jump(); item.classList.add('float-up'); }

      // Score
      const pts = document.createElement('span');
      pts.className = 'points-popup';
      pts.textContent = type === 'coin' ? '+100' : type === 'oneup' ? '+1UP' : type === 'star' ? '★★★' : '+1000';
      item.appendChild(pts);
      setTimeout(() => { pts.remove(); item.classList.remove('activated', 'bounce', 'twinkle', 'spin', 'float-up'); }, 800);
    });
  });

  // ── Konami Code Easter Egg ──
  const konamiSeq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIdx = 0;
  document.addEventListener('keydown', e => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konamiSeq[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === konamiSeq.length) {
        konamiIdx = 0;
        activateKonami();
      }
    } else {
      konamiIdx = key === konamiSeq[0] ? 1 : 0;
    }
  });

  function activateKonami() {
    Audio8Bit.konami();
    // Rainbow CRT overlay
    document.body.classList.add('konami-active');
    // Spawn pixel Marios
    for (let i = 0; i < 20; i++) {
      const m = document.createElement('div');
      m.className = 'konami-sprite';
      m.textContent = ['🍄','⭐','🪙','❤️','🎮','👾'][Math.floor(Math.random()*6)];
      m.style.left = Math.random() * 100 + 'vw';
      m.style.animationDuration = (2 + Math.random() * 3) + 's';
      m.style.animationDelay = Math.random() * 1 + 's';
      m.style.fontSize = (20 + Math.random() * 30) + 'px';
      document.body.appendChild(m);
      setTimeout(() => m.remove(), 5000);
    }
    // Flash message
    const msg = document.createElement('div');
    msg.className = 'konami-msg';
    msg.innerHTML = '🎮 30 LIVES! 🎮<br><small>↑↑↓↓←→←→BA</small>';
    document.body.appendChild(msg);
    setTimeout(() => { msg.remove(); document.body.classList.remove('konami-active'); }, 4000);
  }

  // ── Scroll Reveal ──
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ── CRT Toggle ──
  const crtToggle = document.getElementById('crt-toggle');
  if (crtToggle) {
    crtToggle.addEventListener('click', () => {
      document.body.classList.toggle('crt-off');
      Audio8Bit.coin();
      crtToggle.textContent = document.body.classList.contains('crt-off') ? 'CRT: OFF' : 'CRT: ON';
    });
  }
});
