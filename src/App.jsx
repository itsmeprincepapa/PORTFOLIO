import { useEffect } from 'react';
import portfolioMarkup from './portfolio.html?raw';

export default function App() {
  useEffect(() => {
    const cleanups = [];
    const roles = [
      'étudiant en informatique',
      'développeur web Full Stack',
      'intéressé par l’intelligence artificielle',
    ];
    const typed = document.getElementById('typed');
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let typingTimer;

    const tick = () => {
      if (!typed) return;
      const word = roles[roleIndex];
      typed.textContent = word.slice(0, charIndex);
      if (!deleting && charIndex < word.length) {
        charIndex += 1;
        typingTimer = window.setTimeout(tick, 70);
      } else if (!deleting) {
        deleting = true;
        typingTimer = window.setTimeout(tick, 1400);
      } else if (charIndex > 0) {
        charIndex -= 1;
        typingTimer = window.setTimeout(tick, 35);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingTimer = window.setTimeout(tick, 300);
      }
    };
    tick();
    cleanups.push(() => window.clearTimeout(typingTimer));

    const track = document.getElementById('track');
    if (track && !track.dataset.duplicated) {
      track.innerHTML += track.innerHTML;
      track.dataset.duplicated = 'true';
    }

    const counters = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        entry.target.querySelectorAll('[data-n]').forEach((node) => {
          if (counters.has(node)) return;
          counters.add(node);
          const target = Number(node.dataset.n) || 0;
          let value = 0;
          const step = Math.max(1, Math.round(target / 30));
          const timer = window.setInterval(() => {
            value = Math.min(target, value + step);
            node.textContent = String(value);
            if (value >= target) window.clearInterval(timer);
          }, 40);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    cleanups.push(() => observer.disconnect());

    const bar = document.getElementById('bar');
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (bar) bar.style.width = `${max > 0 ? (doc.scrollTop / max) * 100 : 0}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    const glow = document.getElementById('glow');
    const onMove = (event) => {
      if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    cleanups.push(() => window.removeEventListener('mousemove', onMove));

    const cards = [...document.querySelectorAll('.card')];
    const cardListeners = [];
    cards.forEach((card) => {
      const move = (event) => {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(800px) rotateX(${((y / rect.height - 0.5) * -6)}deg) rotateY(${((x / rect.width - 0.5) * 6)}deg) translateY(-6px)`;
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', move);
      card.addEventListener('mouseleave', leave);
      cardListeners.push(() => {
        card.removeEventListener('mousemove', move);
        card.removeEventListener('mouseleave', leave);
      });
    });
    cleanups.push(...cardListeners);

    const particles = [];
    for (let index = 0; index < 22; index += 1) {
      const particle = document.createElement('span');
      particle.className = 'p';
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.top = `${60 + Math.random() * 60}vh`;
      particle.style.animationDuration = `${12 + Math.random() * 18}s`;
      particle.style.animationDelay = `${-Math.random() * 20}s`;
      particle.style.background = ['#8b7cff', '#2ee6c5', '#ff6bb5'][index % 3];
      document.body.appendChild(particle);
      particles.push(particle);
    }
    cleanups.push(() => particles.forEach((particle) => particle.remove()));

    const onCopy = async (event) => {
      const button = event.target.closest('.copy-contact');
      if (!button) return;
      const value = button.getAttribute('data-copy');
      const feedback = document.getElementById('contact-feedback');
      try {
        await navigator.clipboard.writeText(value);
        if (feedback) feedback.textContent = `Numéro copié : ${value}`;
        button.textContent = 'Numéro copié ✓';
      } catch {
        if (feedback) feedback.textContent = `Sélectionne et copie le numéro : ${value}`;
        button.textContent = value;
      }
    };
    document.addEventListener('click', onCopy);
    cleanups.push(() => document.removeEventListener('click', onCopy));

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div className="min-h-screen text-white" dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />
  );
}
