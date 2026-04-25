// Main entry — composes the page, wires up countdown, scroll reveal, audio.
import {
  heroSection,
  coupleSection,
  infoSection,
  countdownSection,
  venueSection,
  gallerySection,
  footerSection,
} from './sections.js';
import { initCountdown } from './countdown.js';
import { initScrollReveal } from './animations.js';
import { initAudioToggle } from './audio.js';
import { weddingDetails } from './data.js';

const app = document.getElementById('app');

app.innerHTML = [
  heroSection(),
  coupleSection(),
  infoSection(),
  countdownSection(),
  venueSection(),
  gallerySection(),
  footerSection(),
].join('');

// Wire up after content is in DOM
requestAnimationFrame(() => {
  initScrollReveal();
  const countdownEl = document.getElementById('countdown');
  if (countdownEl) initCountdown(weddingDetails.date.iso, countdownEl);
  initAudioToggle();
});

// Smooth scroll for anchor links (if any added later)
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const targetId = a.getAttribute('href').slice(1);
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Console signature
// eslint-disable-next-line no-console
console.log(
  '%c💐 Niharika & Hemanth · 01 May 2026 💐',
  'background:#7a1c2e;color:#c9a13b;font-family:serif;font-size:14px;padding:8px 16px;border-radius:4px;'
);
