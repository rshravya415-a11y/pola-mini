(function () {
  const HERO_CAMERA_SVG = `
    <svg viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hand-drawn pencil sketch of a vintage film camera">
      <!-- Faint pencil construction guidelines -->
      <line x1="24" y1="226" x2="336" y2="226" stroke="#141312" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3 4"/>
      <line x1="180" y1="22" x2="180" y2="256" stroke="#141312" stroke-opacity="0.12" stroke-width="0.8" stroke-dasharray="2 5"/>

      <!-- Camera strap loops -->
      <path d="M56 105 C42 103, 38 118, 48 124" stroke="#141312" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M304 105 C318 103, 322 118, 312 124" stroke="#141312" stroke-width="1.2" stroke-linecap="round"/>

      <!-- Top plate: rewind crank, hot shoe, shutter & advance lever -->
      <path d="M74 86 L74 72 C74 69, 98 69, 98 72 L98 86" stroke="#141312" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M86 69 L86 60 L103 60" stroke="#141312" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M148 86 L148 75 L208 75 L208 86" stroke="#141312" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Shutter button -->
      <path d="M244 86 L244 74 M239 74 L249 74" stroke="#141312" stroke-width="1.4" stroke-linecap="round"/>
      <!-- Film advance lever -->
      <path d="M268 86 L268 78 L286 73 C291 72, 293 77, 288 80 L274 86" stroke="#141312" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Main camera body (double sketchy ink lines) -->
      <path d="M58 92 C58 88, 61 86, 66 86 L294 86 C299 86, 302 89, 302 93 L302 214 C302 219, 298 222, 293 222 L65 222 C60 222, 58 218, 58 214 Z"
            stroke="#141312" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M60 94 L299 93 L300 219 L60 220 Z"
            stroke="#141312" stroke-opacity="0.35" stroke-width="0.9" stroke-linecap="round"/>

      <!-- Top leatherette seam -->
      <path d="M59 118 L301 118" stroke="#141312" stroke-width="1.15"/>
      <path d="M59 204 L301 204" stroke="#141312" stroke-width="1.05"/>

      <!-- Subtle pencil hatching for leatherette texture -->
      <g stroke="#4A4642" stroke-opacity="0.34" stroke-width="0.8" stroke-linecap="round">
        <line x1="68" y1="128" x2="74" y2="122"/>
        <line x1="68" y1="138" x2="78" y2="128"/>
        <line x1="68" y1="148" x2="82" y2="134"/>
        <line x1="68" y1="158" x2="82" y2="144"/>
        <line x1="68" y1="168" x2="82" y2="154"/>
        <line x1="68" y1="178" x2="82" y2="164"/>
        <line x1="68" y1="188" x2="80" y2="176"/>
        <line x1="68" y1="196" x2="77" y2="187"/>

        <line x1="278" y1="130" x2="291" y2="117"/>
        <line x1="276" y1="142" x2="292" y2="126"/>
        <line x1="276" y1="154" x2="292" y2="138"/>
        <line x1="276" y1="166" x2="292" y2="150"/>
        <line x1="276" y1="178" x2="292" y2="162"/>
        <line x1="276" y1="190" x2="292" y2="174"/>
        <line x1="281" y1="198" x2="292" y2="187"/>
      </g>

      <!-- Rangefinder viewfinder window -->
      <rect x="78" y="95" width="32" height="16" stroke="#141312" stroke-width="1.2"/>
      <rect x="83" y="98" width="22" height="10" stroke="#141312" stroke-opacity="0.55" stroke-width="0.8"/>
      <!-- Secondary frame illumination window -->
      <rect x="122" y="96" width="16" height="14" stroke="#141312" stroke-width="1.1"/>
      <line x1="125" y1="99" x2="125" y2="107" stroke="#4A4642" stroke-width="0.7"/>
      <line x1="129" y1="99" x2="129" y2="107" stroke="#4A4642" stroke-width="0.7"/>
      <line x1="133" y1="99" x2="133" y2="107" stroke="#4A4642" stroke-width="0.7"/>

      <!-- Self-timer / tiny rose heart detail -->
      <path d="M254 134 C252 130, 246 131, 246 135 C246 139, 254 144, 254 144 C254 144, 262 139, 262 135 C262 131, 256 130, 254 134 Z"
            stroke="#8C3B42" stroke-width="1.1" fill="#C89FA3" fill-opacity="0.25"/>

      <!-- Central Lens Barrel (concentric sketchy circles) -->
      <circle cx="180" cy="158" r="54" stroke="#141312" stroke-width="1.6"/>
      <circle cx="181" cy="157" r="53.5" stroke="#141312" stroke-opacity="0.3" stroke-width="0.8"/>
      <circle cx="180" cy="158" r="45" stroke="#141312" stroke-width="1.2"/>
      <circle cx="180" cy="158" r="35" stroke="#141312" stroke-width="1.25"/>
      <circle cx="180" cy="158" r="24" stroke="#141312" stroke-width="1.0"/>
      <circle cx="180" cy="158" r="11" stroke="#141312" stroke-width="0.9" stroke-dasharray="2 2"/>

      <!-- Aperture / lens reflection strokes -->
      <path d="M159 144 C164 137, 173 133, 181 134" stroke="#141312" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M164 149 C167 145, 171 143, 176 143" stroke="#8C3B42" stroke-opacity="0.7" stroke-width="1" stroke-linecap="round"/>
      <path d="M196 173 C192 178, 186 181, 180 181" stroke="#4A4642" stroke-width="0.9" stroke-linecap="round"/>

      <!-- Lens hatching bottom right -->
      <g stroke="#4A4642" stroke-opacity="0.4" stroke-width="0.8">
        <line x1="215" y1="186" x2="225" y2="176"/>
        <line x1="208" y1="196" x2="226" y2="178"/>
        <line x1="199" y1="203" x2="222" y2="180"/>
      </g>

      <!-- Delicate hand-drawn sparkles & botanical sprig around the camera -->
      <!-- Top right 4-point star -->
      <path d="M308 48 Q308 62 322 62 Q308 62 308 76 Q308 62 294 62 Q308 62 308 48 Z"
            stroke="#141312" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M276 42 Q276 48 282 48 Q276 48 276 54 Q276 48 270 48 Q276 48 276 42 Z"
            stroke="#8C3B42" stroke-width="0.95"/>

      <!-- Bottom left tiny wildflower sprig -->
      <path d="M34 218 C36 196, 40 180, 44 166" stroke="#141312" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M38 196 C28 192, 24 185, 31 184 C36 184, 38 191, 38 196 Z" stroke="#141312" stroke-width="0.95"/>
      <path d="M41 183 C49 179, 53 172, 46 171 C41 171, 40 178, 41 183 Z" stroke="#141312" stroke-width="0.95"/>
      <circle cx="44" cy="162" r="3" stroke="#8C3B42" stroke-width="1"/>
      <path d="M44 159 C41 153, 47 153, 44 159 M47 162 C53 159, 53 165, 47 162 M44 165 C47 171, 41 171, 44 165 M41 162 C35 165, 35 159, 41 162"
            stroke="#141312" stroke-width="0.95" stroke-linecap="round"/>

      <!-- Tiny butterfly top left -->
      <path d="M48 54 C38 42, 28 48, 36 58 C29 63, 35 72, 46 62" stroke="#141312" stroke-width="1" stroke-linecap="round"/>
      <path d="M48 54 C58 42, 68 48, 60 58 C67 63, 61 72, 50 62" stroke="#141312" stroke-width="1" stroke-linecap="round"/>
      <line x1="48" y1="51" x2="48" y2="66" stroke="#141312" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M48 52 C45 46, 42 45, 41 46 M48 52 C51 46, 54 45, 55 46" stroke="#141312" stroke-width="0.8" stroke-linecap="round"/>
    </svg>
  `;

  const MINI_CAMERA_SVG = `
    <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="15" width="64" height="38" stroke="#141312" stroke-width="1.3"/>
      <path d="M26 15 L30 9 L50 9 L54 15" stroke="#141312" stroke-width="1.2"/>
      <circle cx="40" cy="34" r="12" stroke="#141312" stroke-width="1.3"/>
      <circle cx="40" cy="34" r="6" stroke="#8C3B42" stroke-width="1"/>
      <circle cx="62" cy="22" r="2" stroke="#141312" stroke-width="1"/>
    </svg>
  `;

  const MARGIN_DOODLES = [
    {
      top: '10%',
      left: '2.5%',
      width: 68,
      rotate: -10,
      rose: false,
      svg: `<svg viewBox="0 0 80 110" fill="none"><path d="M40 100 C38 72, 42 48, 40 24" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/><path d="M39 74 C24 68, 20 58, 30 56 C36 56, 39 66, 39 74 Z" stroke="currentColor" stroke-width="1"/><path d="M41 56 C54 50, 60 40, 50 38 C44 38, 41 48, 41 56 Z" stroke="currentColor" stroke-width="1"/><circle cx="40" cy="20" r="3" stroke="currentColor" stroke-width="1"/><path d="M40 16 C35 6, 45 6, 40 16 M44 20 C54 15, 54 25, 44 20 M40 24 C45 34, 35 34, 40 24 M36 20 C26 25, 26 15, 36 20" stroke="currentColor" stroke-width="0.95"/></svg>`,
    },
    {
      top: '18%',
      right: '3%',
      width: 58,
      rotate: 12,
      rose: true,
      svg: `<svg viewBox="0 0 70 70" fill="none"><path d="M35 8 Q35 35 62 35 Q35 35 35 62 Q35 35 8 35 Q35 35 35 8 Z" stroke="currentColor" stroke-width="1.1"/><path d="M16 14 Q16 20 22 20 Q16 20 16 26 Q16 20 10 20 Q16 20 16 14 Z" stroke="currentColor" stroke-width="0.9"/></svg>`,
    },
    {
      top: '68%',
      left: '2%',
      width: 64,
      rotate: 8,
      rose: false,
      svg: `<svg viewBox="0 0 80 70" fill="none"><rect x="12" y="10" width="56" height="48" stroke="currentColor" stroke-width="1.1"/><line x1="20" y1="10" x2="20" y2="58" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 3"/><line x1="60" y1="10" x2="60" y2="58" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4 3"/><rect x="26" y="18" width="28" height="32" stroke="currentColor" stroke-width="0.9"/></svg>`,
    },
    {
      bottom: '12%',
      right: '2.5%',
      width: 72,
      rotate: -8,
      rose: false,
      svg: `<svg viewBox="0 0 90 70" fill="none"><path d="M45 28 C33 13, 18 20, 28 34 C19 41, 27 54, 43 41" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/><path d="M45 28 C57 13, 72 20, 62 34 C71 41, 63 54, 47 41" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/><line x1="45" y1="24" x2="45" y2="47" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/><path d="M45 24 C41 16, 37 15, 35 16 M45 24 C49 16, 53 15, 55 16" stroke="currentColor" stroke-width="0.85"/></svg>`,
    },
    {
      bottom: '28%',
      right: '5%',
      width: 38,
      rotate: -14,
      rose: true,
      svg: `<svg viewBox="0 0 50 50" fill="none"><path d="M25 18 C21 11, 11 13, 11 21 C11 29, 25 39, 25 39 C25 39, 39 29, 39 21 C39 13, 29 11, 25 18 Z" stroke="currentColor" stroke-width="1.1"/></svg>`,
    },
  ];

  window.PolaSketches = {
    mount() {
      const heroContainer = document.getElementById('hero-camera-sketch');
      if (heroContainer) {
        heroContainer.innerHTML = HERO_CAMERA_SVG;
      }

      const miniContainer = document.getElementById('mini-camera-sketch');
      if (miniContainer) {
        miniContainer.innerHTML = MINI_CAMERA_SVG;
      }

      const sketchLayer = document.getElementById('sketch-layer');
      if (sketchLayer) {
        sketchLayer.innerHTML = '';
        MARGIN_DOODLES.forEach((doodle) => {
          const el = document.createElement('div');
          el.className = 'margin-doodle' + (doodle.rose ? ' is-rose' : '');
          el.style.width = doodle.width + 'px';
          el.style.transform = `rotate(${doodle.rotate}deg)`;
          if (doodle.top) el.style.top = doodle.top;
          if (doodle.bottom) el.style.bottom = doodle.bottom;
          if (doodle.left) el.style.left = doodle.left;
          if (doodle.right) el.style.right = doodle.right;
          el.innerHTML = doodle.svg;
          sketchLayer.appendChild(el);
        });
      }
    },
  };
})();
