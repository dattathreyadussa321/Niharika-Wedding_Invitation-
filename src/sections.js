// Section templates — return HTML strings. Composed in main.js.
import {
  ganesh,
  mangoLeavesGarland,
  kalasam,
  lotusDivider,
  rangoli,
  cornerFlourish,
  templeArch,
  qrCode,
  monogram,
  peacockFeather,
} from './decorations.js';
import { weddingDetails as W } from './data.js';

// ---------- HERO ----------
export const heroSection = () => `
  <section class="hero" id="home">
    <div class="hero-toran">${mangoLeavesGarland}</div>
    <div class="hero-content">
      <div class="hero-ganesh">${ganesh}</div>
      <div class="hero-blessing">
        ${W.blessings.map((b) => `<span>${b}</span>`).join('')}
      </div>
      <h1 class="hero-title">${W.bride.name}<span class="amp">&amp;</span>${W.groom.name}</h1>
      <p class="hero-title-te">${W.bride.nameTe} &nbsp;◆&nbsp; ${W.groom.nameTe}</p>
      <p class="hero-tagline">
        Together with our families, we joyfully invite you to share<br/>
        in the celebration of our wedding.
      </p>
      <div class="hero-date-card">
        <div class="hero-date-day">${W.date.day}</div>
        <div class="hero-date-meta">
          <strong>${W.date.monthEn} ${W.date.year}</strong>
          <span>${W.date.weekday} · ${W.date.time}</span>
        </div>
      </div>
    </div>
    <div class="scroll-cue">Scroll</div>
  </section>
`;

// ---------- COUPLE ----------
export const coupleSection = () => `
  <section class="couple" id="couple">
    <div class="container">
      <div class="couple-header reveal">
        <p class="eyebrow">The Couple</p>
        <h2 class="section-title">Two Hearts, One Soul</h2>
        <p class="section-title-te">వధూవరులు</p>
        <div class="divider">${lotusDivider}</div>
      </div>

      <div class="couple-grid">
        <article class="couple-card reveal reveal-delay-1">
          <div class="couple-portrait">
            <span class="initial">${W.bride.initial}</span>
          </div>
          <p class="couple-honorific">${W.bride.honorific}</p>
          <h3 class="couple-name">${W.bride.name}</h3>
          <p class="couple-name-te">${W.bride.nameTe}</p>
          <p class="couple-parents">
            ${W.bride.parents.note}<br/>
            ${W.bride.parents.en}<br/>
            <strong>${W.bride.parents.father}</strong>
            <strong>${W.bride.parents.mother}</strong>
          </p>
        </article>

        <div class="couple-amp reveal reveal-delay-2">&amp;</div>

        <article class="couple-card reveal reveal-delay-3">
          <div class="couple-portrait">
            <span class="initial">${W.groom.initial}</span>
          </div>
          <p class="couple-honorific">${W.groom.honorific}</p>
          <h3 class="couple-name">${W.groom.name}</h3>
          <p class="couple-name-te">${W.groom.nameTe}</p>
          <p class="couple-parents">
            ${W.groom.parents.note}<br/>
            ${W.groom.parents.en}<br/>
            <strong>${W.groom.parents.father}</strong>
            <strong>${W.groom.parents.mother}</strong>
          </p>
        </article>
      </div>
    </div>
  </section>
`;

// ---------- WEDDING INFO ----------
export const infoSection = () => `
  <section class="wedding-info" id="details">
    <div class="container">
      <div class="couple-header reveal">
        <p class="eyebrow">Sumuhurtham</p>
        <h2 class="section-title">Save the Date</h2>
        <p class="section-title-te">వివాహ మహోత్సవం</p>
        <div class="divider">${lotusDivider}</div>
        <p class="section-subtitle">
          ${W.date.samvatsaram} · ${W.date.nakshatram}
        </p>
      </div>

      <div class="info-grid">
        <div class="info-card reveal reveal-delay-1">
          <svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2">
            <rect x="6" y="10" width="36" height="32" rx="2"/>
            <line x1="6" y1="18" x2="42" y2="18"/>
            <line x1="14" y1="6" x2="14" y2="14"/>
            <line x1="34" y1="6" x2="34" y2="14"/>
            <circle cx="24" cy="30" r="3" fill="currentColor"/>
          </svg>
          <h3>The Date</h3>
          <p class="info-value">${W.date.day} ${W.date.monthEn} ${W.date.year}</p>
          <p class="info-meta">${W.date.weekday}</p>
          <p class="info-meta-te">${W.date.weekdayTe} · ${W.date.monthTe}</p>
        </div>

        <div class="info-card reveal reveal-delay-2">
          <svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2">
            <circle cx="24" cy="24" r="18"/>
            <path d="M24 12 L24 24 L32 28" stroke-linecap="round"/>
            <circle cx="24" cy="24" r="1.5" fill="currentColor"/>
          </svg>
          <h3>The Time</h3>
          <p class="info-value">${W.date.time}</p>
          <p class="info-meta">${W.date.lagnam}</p>
          <p class="info-meta-te">${W.date.lagnamTe}</p>
        </div>

        <div class="info-card reveal reveal-delay-3">
          <svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2">
            <path d="M24 6 L27 18 L40 19 L30 27 L33 40 L24 33 L15 40 L18 27 L8 19 L21 18 Z" stroke-linejoin="round"/>
            <circle cx="24" cy="24" r="2" fill="currentColor"/>
          </svg>
          <h3>Muhurtham</h3>
          <p class="info-value">${W.date.nakshatram}</p>
          <p class="info-meta">${W.date.samvatsaram}</p>
          <p class="info-meta-te">${W.date.nakshatramTe}</p>
        </div>
      </div>
    </div>
  </section>
`;

// ---------- COUNTDOWN ----------
export const countdownSection = () => `
  <section class="countdown" id="countdown">
    <div class="countdown-rangoli left">${rangoli}</div>
    <div class="countdown-rangoli right">${rangoli}</div>
    <div class="container countdown-content">
      <div class="reveal">
        <p class="eyebrow">The Big Day</p>
        <h2 class="section-title">Counting Every Moment</h2>
        <div class="divider">${lotusDivider}</div>
        <p class="section-subtitle">
          Until we exchange vows under the blessings of our elders.
        </p>
      </div>

      <div class="countdown-grid reveal reveal-delay-2">
        <div class="countdown-block">
          <span class="num" data-countdown="days">00</span>
          <span class="label">Days</span>
        </div>
        <div class="countdown-block">
          <span class="num" data-countdown="hours">00</span>
          <span class="label">Hours</span>
        </div>
        <div class="countdown-block">
          <span class="num" data-countdown="minutes">00</span>
          <span class="label">Minutes</span>
        </div>
        <div class="countdown-block">
          <span class="num" data-countdown="seconds">00</span>
          <span class="label">Seconds</span>
        </div>
      </div>

      <p class="countdown-celebration">
        🌸 The day has arrived. With the blessings of all, we begin our journey together. 🌸
      </p>
    </div>
  </section>
`;

// ---------- VENUE ----------
export const venueSection = () => `
  <section class="venue" id="venue">
    <div class="container">
      <div class="couple-header reveal">
        <p class="eyebrow">The Venue</p>
        <h2 class="section-title">Kalyana Vedika</h2>
        <p class="section-title-te">కల్యాణ వేదిక</p>
        <div class="divider">${lotusDivider}</div>
      </div>

      <div class="venue-grid">
        <div class="venue-info reveal reveal-delay-1">
          <h3 class="venue-name">${W.venue.name}</h3>
          <p class="venue-name-te">${W.venue.nameTe}</p>
          <p class="venue-address">
            ${W.venue.address}<br/>
            <em>${W.venue.district}</em>
          </p>
          <a href="${W.venue.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-map">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Open in Google Maps
          </a>
        </div>

        <div class="venue-qr reveal reveal-delay-3">
          <div class="qr-frame">
            ${qrCode(220)}
          </div>
          <div class="qr-caption">
            <strong>Scan for Directions</strong>
            Venue Location
          </div>
        </div>
      </div>
    </div>
  </section>
`;

// ---------- GALLERY ----------
export const gallerySection = () => `
  <section class="gallery" id="gallery">
    <div class="container">
      <div class="couple-header reveal">
        <p class="eyebrow">Memories</p>
        <h2 class="section-title">Moments to Cherish</h2>
        <p class="section-title-te">జ్ఞాపకాలు</p>
        <div class="divider">${lotusDivider}</div>
        <p class="section-subtitle">
          Photos from our pre-wedding rituals and celebrations will be added here soon.
        </p>
      </div>

      <div class="gallery-grid">
        <div class="gallery-item reveal reveal-delay-1">
          ${kalasam}
          <span class="label">Engagement</span>
        </div>
        <div class="gallery-item reveal reveal-delay-2">
          ${peacockFeather}
          <span class="label">Mehendi</span>
        </div>
        <div class="gallery-item reveal reveal-delay-3">
          ${rangoli}
          <span class="label">Sangeet</span>
        </div>
        <div class="gallery-item reveal reveal-delay-1">
          ${templeArch}
          <span class="label">Pellikuthuru</span>
        </div>
        <div class="gallery-item reveal reveal-delay-2">
          ${peacockFeather}
          <span class="label">Haldi</span>
        </div>
        <div class="gallery-item reveal reveal-delay-3">
          ${kalasam}
          <span class="label">Wedding</span>
        </div>
        <div class="gallery-item reveal reveal-delay-4">
          ${rangoli}
          <span class="label">Reception</span>
        </div>
      </div>
    </div>
  </section>
`;

// ---------- FOOTER ----------
export const footerSection = () => `
  <footer class="footer" id="contact">
    <div class="container">
      <div class="footer-monogram reveal">${monogram}</div>

      <p class="footer-blessing reveal reveal-delay-1">
        With the blessings of our elders and the love of our family &amp; friends,<br/>
        we look forward to celebrating with you.
      </p>
      <p class="footer-blessing-te reveal reveal-delay-2">
        మీ రాక మా కోరిక · కర్పించుకోవాలి తీరిక<br/>
        కళకళలాడాలి కల్యాణ వేదిక
      </p>

      <div class="footer-families">
        <div class="footer-family reveal reveal-delay-1">
          <h4>Bride's Family</h4>
          <p>
            <strong>Sri Gajula Sathyaramulu</strong>
            <strong>Smt. Gajula Hemalatha</strong>
            <em>${W.family.address}</em>
          </p>
        </div>
        <div class="footer-family reveal reveal-delay-2">
          <h4>Groom's Family</h4>
          <p>
            <strong>Smt. Chinthada Jayalaxmi</strong>
            <strong>Late Sri Siddaiah</strong>
            <em>R/o Bobbili Town</em>
          </p>
        </div>
      </div>

      <div class="footer-contact reveal reveal-delay-3">
        ${W.family.contacts
          .map(
            (c) =>
              `<a href="tel:${c.replace(/\s/g, '')}">📞 ${c}</a>`
          )
          .join('')}
      </div>

      <p class="footer-credit">
        With Best Compliments from · Near &amp; Dear &nbsp;◆&nbsp; ${W.date.day} ${W.date.monthEn} ${W.date.year}
      </p>
    </div>
  </footer>
`;
