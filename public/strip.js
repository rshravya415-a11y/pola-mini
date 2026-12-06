(function () {
  const TONES = {
    ivory: {
      bg: '#FAF6EE',
      border: '#141312',
      subBorder: 'rgba(20, 19, 18, 0.28)',
      text: '#141312',
      muted: '#5D5750',
      accent: '#8C3B42',
    },
    rose: {
      bg: '#F4E8E8',
      border: '#4A2B2E',
      subBorder: 'rgba(140, 59, 66, 0.34)',
      text: '#2B1B1D',
      muted: '#745256',
      accent: '#8C3B42',
    },
    noir: {
      bg: '#161514',
      border: '#E9E3D8',
      subBorder: 'rgba(250, 247, 242, 0.25)',
      text: '#FAF7F2',
      muted: '#B5AEA4',
      accent: '#C89FA3',
    },
  };

  function drawFourPointStar(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx, cy, cx + r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r);
    ctx.quadraticCurveTo(cx, cy, cx - r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    ctx.stroke();
    ctx.restore();
  }

  function drawTinyHeart(ctx, cx, cy, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy + size * 0.25);
    ctx.bezierCurveTo(cx - size, cy - size * 0.45, cx - size * 0.9, cy + size * 0.55, cx, cy + size * 0.95);
    ctx.bezierCurveTo(cx + size * 0.9, cy + size * 0.55, cx + size, cy - size * 0.45, cx, cy + size * 0.25);
    ctx.stroke();
    ctx.restore();
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function formatEditorialDate() {
    const now = new Date();
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const day = String(now.getDate()).padStart(2, '0');
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    return `${day} ${month} ${year}`;
  }

  async function renderStrip(canvas, options) {
    const {
      photos,
      filterName,
      note = 'a little moment',
      tone = 'ivory',
    } = options;

    if (!photos || photos.length === 0) return;

    const palette = TONES[tone] || TONES.ivory;
    const count = photos.length;

    // High-resolution strip dimensions for crisp PNG download
    const stripWidth = 960;
    const outerPadX = 68;
    const topPad = 86;
    const frameGap = 42;
    const bottomFooterHeight = 250;

    const frameWidth = stripWidth - outerPadX * 2;
    const frameHeight = Math.round(frameWidth * 0.75); // 4:3 editorial frame

    const stripHeight =
      topPad +
      count * frameHeight +
      (count - 1) * frameGap +
      bottomFooterHeight;

    canvas.width = stripWidth;
    canvas.height = stripHeight;

    const ctx = canvas.getContext('2d');

    // 1. Paper background
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, stripWidth, stripHeight);

    // Subtle organic paper grain specks
    ctx.save();
    for (let i = 0; i < 1800; i += 1) {
      const x = Math.random() * stripWidth;
      const y = Math.random() * stripHeight;
      ctx.fillStyle = tone === 'noir' ? 'rgba(255,255,255,0.03)' : 'rgba(20,19,18,0.028)';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.restore();

    // 2. Fine double vintage editorial border
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, stripWidth - 36, stripHeight - 36);

    ctx.strokeStyle = palette.subBorder;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 28, stripWidth - 56, stripHeight - 56);

    // Top tiny editorial mark
    ctx.fillStyle = palette.muted;
    ctx.font = '400 18px "IBM Plex Mono", "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`CABINE PHOTOGRAPHIQUE · ${count} FRAMES`, stripWidth / 2, 62);

    // 3. Draw each captured photo in vertical sequence
    const loadedImages = await Promise.all(photos.map((src) => loadImage(src)));

    loadedImages.forEach((img, idx) => {
      const y = topPad + idx * (frameHeight + frameGap);

      // Subtle paper mat border behind image
      ctx.fillStyle = palette.bg;
      ctx.fillRect(outerPadX - 4, y - 4, frameWidth + 8, frameHeight + 8);

      // Draw image cropped cleanly to cover 4:3 frame
      const imgAspect = img.width / img.height;
      const boxAspect = frameWidth / frameHeight;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (imgAspect > boxAspect) {
        sw = img.height * boxAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxAspect;
        sy = (img.height - sh) / 2;
      }

      ctx.drawImage(img, sx, sy, sw, sh, outerPadX, y, frameWidth, frameHeight);

      // Crisp vintage photo frame hairline
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 2;
      ctx.strokeRect(outerPadX, y, frameWidth, frameHeight);

      // Tiny film frame number on bottom-right margin of each frame
      ctx.fillStyle = palette.muted;
      ctx.font = '400 17px "IBM Plex Mono", "Courier New", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`0${idx + 1}`, outerPadX + frameWidth, y + frameHeight + 24);
    });

    // 4. Vintage Strip Footer (Brand, handwritten note, stars & date)
    const footerTop = topPad + count * frameHeight + (count - 1) * frameGap + 56;

    // Delicate dividing hairline
    ctx.strokeStyle = palette.subBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(outerPadX + 40, footerTop);
    ctx.lineTo(stripWidth - outerPadX - 40, footerTop);
    ctx.stroke();

    // Decorative hand-drawn stars & tiny heart
    drawFourPointStar(ctx, outerPadX + 26, footerTop + 58, 16, palette.accent);
    drawTinyHeart(ctx, stripWidth - outerPadX - 28, footerTop + 46, 13, palette.accent);

    // Handwritten journal note
    const cleanNote = (note || '').trim() || 'a little moment, captured forever';
    ctx.fillStyle = palette.accent;
    ctx.font = 'italic 42px "La Belle Aurore", "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(cleanNote, stripWidth / 2, footerTop + 68);

    // Brand Title
    ctx.fillStyle = palette.text;
    ctx.font = 'italic 400 54px "Playfair Display", Georgia, serif';
    ctx.fillText('Pola Mini', stripWidth / 2, footerTop + 132);

    // Date & Filter Metadata
    ctx.fillStyle = palette.muted;
    ctx.font = '400 19px "IBM Plex Mono", "Courier New", monospace';
    ctx.fillText(
      `${filterName.toUpperCase()}  ·  ${formatEditorialDate()}`,
      stripWidth / 2,
      footerTop + 170
    );
  }

  function downloadStripPng(canvas) {
    return new Promise((resolve) => {
      const filename = `pola-mini-strip-${Date.now()}.png`;
      const triggerDownload = (href, shouldRevoke) => {
        const link = document.createElement('a');
        link.href = href;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (shouldRevoke) {
          setTimeout(() => URL.revokeObjectURL(href), 1500);
        }
        resolve(filename);
      };

      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownload(url, true);
          } else {
            triggerDownload(canvas.toDataURL('image/png'), false);
          }
        }, 'image/png');
      } else {
        triggerDownload(canvas.toDataURL('image/png'), false);
      }
    });
  }

  window.PolaStrip = {
    render: renderStrip,
    downloadPng: downloadStripPng,
  };
})();
