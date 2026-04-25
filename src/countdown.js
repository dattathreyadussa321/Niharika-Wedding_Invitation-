// Lightweight countdown — pure JS, no dependencies.

export function initCountdown(targetIso, container) {
  const targetTime = new Date(targetIso).getTime();
  const blocks = {
    days: container.querySelector('[data-countdown="days"]'),
    hours: container.querySelector('[data-countdown="hours"]'),
    minutes: container.querySelector('[data-countdown="minutes"]'),
    seconds: container.querySelector('[data-countdown="seconds"]'),
  };

  const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

  const tick = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      blocks.days.textContent = '00';
      blocks.hours.textContent = '00';
      blocks.minutes.textContent = '00';
      blocks.seconds.textContent = '00';
      container.classList.add('is-celebrating');
      return false;
    }

    const days = diff / (1000 * 60 * 60 * 24);
    const hours = (diff / (1000 * 60 * 60)) % 24;
    const minutes = (diff / (1000 * 60)) % 60;
    const seconds = (diff / 1000) % 60;

    // Apply with tiny scale animation when seconds change
    const newSec = pad(seconds);
    if (blocks.seconds.textContent !== newSec) {
      blocks.seconds.textContent = newSec;
      blocks.seconds.style.transform = 'scale(1.08)';
      requestAnimationFrame(() => {
        blocks.seconds.style.transform = 'scale(1)';
      });
    }
    blocks.days.textContent = pad(days);
    blocks.hours.textContent = pad(hours);
    blocks.minutes.textContent = pad(minutes);
    return true;
  };

  if (tick()) {
    const interval = setInterval(() => {
      if (!tick()) clearInterval(interval);
    }, 1000);
  }
}
