(function () {
  const FILTERS = [
    {
      id: 'noir',
      name: 'Noir',
      code: 'MONO 400',
      swatch: 'linear-gradient(135deg, #141312 50%, #e7e2d8 50%)',
      desc: 'High-contrast Parisian silver gelatin monochrome.',
      cssFilter: 'grayscale(100%) contrast(1.24) brightness(1.02)',
      tintColor: 'rgba(20, 19, 18, 0.04)',
      tintBlend: 'multiply',
    },
    {
      id: 'cherry',
      name: 'Cherry',
      code: 'ROSE 200',
      swatch: 'linear-gradient(135deg, #8C3B42 50%, #F4E6E7 50%)',
      desc: 'Editorial dusty rose highlights with muted cherry shadows.',
      cssFilter: 'contrast(1.06) saturate(0.92) sepia(0.14) hue-rotate(-14deg) brightness(1.03)',
      tintColor: 'rgba(140, 59, 66, 0.14)',
      tintBlend: 'soft-light',
    },
    {
      id: 'ocean',
      name: 'Ocean',
      code: 'COOL 160',
      swatch: 'linear-gradient(135deg, #3E5A68 50%, #DCE6EA 50%)',
      desc: 'Crisp slate-blue coastal film with serene silver mids.',
      cssFilter: 'contrast(1.08) saturate(0.84) brightness(1.01) hue-rotate(8deg)',
      tintColor: 'rgba(62, 98, 118, 0.17)',
      tintBlend: 'soft-light',
    },
    {
      id: 'golden-hour',
      name: 'Golden Hour',
      code: 'WARM 400',
      swatch: 'linear-gradient(135deg, #B57B45 50%, #F7EAD7 50%)',
      desc: 'Honeyed late-afternoon sunlight and warm amber skin tones.',
      cssFilter: 'sepia(0.28) saturate(1.18) contrast(1.04) brightness(1.06)',
      tintColor: 'rgba(214, 154, 82, 0.16)',
      tintBlend: 'soft-light',
    },
    {
      id: 'soft-glow',
      name: 'Soft Glow',
      code: 'DREAM 100',
      swatch: 'linear-gradient(135deg, #C89FA3 45%, #FDFBF7 55%)',
      desc: 'Creamy lifted blacks, airy ivory bloom, and gentle romance.',
      cssFilter: 'contrast(0.9) brightness(1.1) saturate(0.86) sepia(0.08)',
      tintColor: 'rgba(253, 245, 240, 0.18)',
      tintBlend: 'screen',
    },
    {
      id: 'vintage',
      name: 'Vintage',
      code: 'CABINE 74',
      swatch: 'linear-gradient(135deg, #6E5D4F 50%, #EDE3D2 50%)',
      desc: 'Authentic faded 1970s French photobooth warmth and subtle grain.',
      cssFilter: 'sepia(0.38) contrast(0.96) brightness(0.98) saturate(0.76)',
      tintColor: 'rgba(120, 96, 72, 0.16)',
      tintBlend: 'multiply',
    },
  ];

  function getFilter(id) {
    return FILTERS.find((f) => f.id === id) || FILTERS[0];
  }

  function clampByte(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v | 0;
  }

  /**
   * Applies pixel-accurate film grading, soft glow, and fine film grain onto a canvas 2D context.
   */
  function applyFilterToCanvas(ctx, width, height, filterId) {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      if (filterId === 'noir') {
        // Silver gelatin luminance + S-curve contrast
        let lum = 0.299 * r + 0.587 * g + 0.114 * b;
        lum = ((lum / 255 - 0.5) * 1.28 + 0.52) * 255;
        const grain = (Math.random() - 0.5) * 14;
        r = g = b = lum + grain;
      } else if (filterId === 'cherry') {
        // Muted cherry shadows + dusty rose creamy highlights
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        r = r * 1.05 + 16 * (1 - lum) + 8 * lum;
        g = g * 0.91 + 4;
        b = b * 0.94 + 10 * (1 - lum);
        // Slight contrast lift
        r = (r - 128) * 1.06 + 128;
        g = (g - 128) * 1.06 + 128;
        b = (b - 128) * 1.06 + 128;
      } else if (filterId === 'ocean') {
        // Cool slate-blue shadows and crisp silver highlights
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        r = r * 0.86 + 6;
        g = g * 0.98 + 8 * (1 - lum);
        b = b * 1.12 + 20 * (1 - lum);
        r = (r - 128) * 1.08 + 128;
        g = (g - 128) * 1.08 + 128;
        b = (b - 128) * 1.08 + 128;
      } else if (filterId === 'golden-hour') {
        // Warm honeyed highlights and amber midtones
        r = r * 1.12 + 18;
        g = g * 1.02 + 8;
        b = b * 0.82 - 4;
        r = (r - 128) * 1.05 + 128;
        g = (g - 128) * 1.05 + 128;
        b = (b - 128) * 1.05 + 128;
      } else if (filterId === 'soft-glow') {
        // Lifted shadows, creamy warm-rose airiness, lower contrast
        r = (r - 128) * 0.88 + 144;
        g = (g - 128) * 0.88 + 139;
        b = (b - 128) * 0.88 + 138;
      } else if (filterId === 'vintage') {
        // Faded warm sepia + matte blacks + subtle film grain
        const sr = 0.393 * r + 0.769 * g + 0.189 * b;
        const sg = 0.349 * r + 0.686 * g + 0.168 * b;
        const sb = 0.272 * r + 0.534 * g + 0.131 * b;
        r = r * 0.52 + sr * 0.48;
        g = g * 0.52 + sg * 0.48;
        b = b * 0.52 + sb * 0.48;
        // Fade blacks & add organic grain
        const grain = (Math.random() - 0.5) * 18;
        r = r * 0.9 + 16 + grain;
        g = g * 0.89 + 14 + grain;
        b = b * 0.84 + 12 + grain;
      }

      data[i] = clampByte(r);
      data[i + 1] = clampByte(g);
      data[i + 2] = clampByte(b);
    }

    ctx.putImageData(imgData, 0, 0);

    // Subtle soft bloom pass for Soft Glow
    if (filterId === 'soft-glow') {
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.filter = 'blur(6px)';
      ctx.drawImage(ctx.canvas, 0, 0, width, height);
      ctx.restore();
    }

    // Subtle edge vignette for Vintage & Noir
    if (filterId === 'vintage' || filterId === 'noir') {
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.3,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, filterId === 'noir' ? 'rgba(10,9,9,0.34)' : 'rgba(38,28,20,0.3)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
  }

  /**
   * Renders a curated editorial sample scene onto the Filter Preview canvas
   * so users can compare Noir, Cherry, Ocean, Golden Hour, Soft Glow, and Vintage immediately.
   */
  function drawSampleEditorialScene(canvas, filterId) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Warm sunlit French studio wall & window light
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#E9DEC9');
    bgGrad.addColorStop(0.55, '#D7C4B0');
    bgGrad.addColorStop(1, '#9E8574');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Diagonal window light beam
    ctx.save();
    ctx.fillStyle = 'rgba(255, 248, 236, 0.42)';
    ctx.beginPath();
    ctx.moveTo(w * 0.14, 0);
    ctx.lineTo(w * 0.62, 0);
    ctx.lineTo(w * 0.92, h);
    ctx.lineTo(w * 0.32, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Window pane shadow lines
    ctx.strokeStyle = 'rgba(58, 44, 36, 0.25)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.38, 0);
    ctx.lineTo(w * 0.62, h);
    ctx.moveTo(w * 0.1, h * 0.42);
    ctx.lineTo(w * 0.9, h * 0.42);
    ctx.stroke();

    // Linen table surface
    ctx.fillStyle = '#C9B59F';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    // Ceramic vase with wildflowers
    ctx.fillStyle = '#F6F0E6';
    ctx.strokeStyle = '#3B322C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.54);
    ctx.quadraticCurveTo(w * 0.16, h * 0.72, w * 0.21, h * 0.79);
    ctx.lineTo(w * 0.33, h * 0.79);
    ctx.quadraticCurveTo(w * 0.38, h * 0.72, w * 0.32, h * 0.54);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Botanical stems & cherry-rose blossoms
    const stems = [
      [w * 0.26, h * 0.54, w * 0.19, h * 0.28, '#C86D72'],
      [w * 0.27, h * 0.54, w * 0.27, h * 0.22, '#E8C5B8'],
      [w * 0.28, h * 0.54, w * 0.36, h * 0.3, '#A6464E'],
    ];
    stems.forEach(([x1, y1, x2, y2, petal]) => {
      ctx.strokeStyle = '#4B5D44';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2 - 8, (y1 + y2) / 2, x2, y2);
      ctx.stroke();

      ctx.fillStyle = petal;
      for (let a = 0; a < 5; a += 1) {
        const angle = (a * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(x2 + Math.cos(angle) * 7, y2 + Math.sin(angle) * 7, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#E0B262';
      ctx.beginPath();
      ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Editorial portrait silhouette (fashion beret + scarf vibe)
    const px = w * 0.68;
    const py = h * 0.45;
    // Shoulders
    ctx.fillStyle = '#2B2625';
    ctx.beginPath();
    ctx.ellipse(px, h * 0.84, w * 0.18, h * 0.23, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Neck & head
    ctx.fillStyle = '#E8C9B6';
    ctx.fillRect(px - 14, py + 32, 28, 42);
    ctx.beginPath();
    ctx.ellipse(px, py + 6, 36, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair & beret
    ctx.fillStyle = '#382B26';
    ctx.beginPath();
    ctx.ellipse(px + 4, py - 10, 42, 34, 0.1, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    ctx.fillStyle = '#8C3B42';
    ctx.beginPath();
    ctx.ellipse(px - 6, py - 30, 46, 17, -0.18, 0, Math.PI * 2);
    ctx.fill();

    // Facial minimal editorial lines
    ctx.strokeStyle = '#382B26';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(px - 12, py + 2, 4, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + 10, py + 2, 4, Math.PI, Math.PI * 2);
    ctx.stroke();

    // Lip tint
    ctx.fillStyle = '#A6464E';
    ctx.beginPath();
    ctx.ellipse(px - 1, py + 25, 8, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Apply chosen filter directly to the rendered sample!
    applyFilterToCanvas(ctx, w, h, filterId);
  }

  window.PolaFilters = {
    list: FILTERS,
    get: getFilter,
    applyToCanvas: applyFilterToCanvas,
    drawSamplePreview: drawSampleEditorialScene,
  };
})();
