import * as THREE from 'three';

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

export function createRoadTexture() {
  const [canvas, ctx] = makeCanvas(512, 512);
  // Asphalt base
  ctx.fillStyle = '#262B38';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 4500; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 32 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 10})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer white edge lines
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(18, 0, 10, 512);
  ctx.fillRect(484, 0, 10, 512);

  // Double yellow center lines
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(244, 0, 8, 512);
  ctx.fillRect(260, 0, 8, 512);

  // Dashed lane dividers
  ctx.fillStyle = '#F8FAFC';
  for (let y = 16; y < 512; y += 64) {
    ctx.fillRect(132, y, 6, 32);
    ctx.fillRect(374, y, 6, 32);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSidewalkTexture() {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#64748B';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFacadeTexture(style = 'glass') {
  const [canvas, ctx] = makeCanvas(256, 512);
  if (style === 'glass') {
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 16; y < 490; y += 44) {
      for (let x = 14; x < 240; x += 38) {
        const lit = Math.random() > 0.35;
        ctx.fillStyle = lit ? '#38BDF8' : '#0F172A';
        ctx.fillRect(x, y, 26, 30);
        if (lit) {
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.fillRect(x + 2, y + 2, 10, 26);
        }
      }
    }
  } else if (style === 'warm') {
    ctx.fillStyle = '#4A3548';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 20; y < 490; y += 52) {
      for (let x = 18; x < 235; x += 44) {
        const lit = Math.random() > 0.28;
        ctx.fillStyle = lit ? '#FDE68A' : '#1F2937';
        ctx.fillRect(x, y, 28, 34);
      }
    }
  } else {
    // Neon boutique
    ctx.fillStyle = '#1B1638';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 18; y < 490; y += 48) {
      for (let x = 16; x < 235; x += 42) {
        const lit = Math.random() > 0.3;
        ctx.fillStyle = lit ? (y % 96 === 18 ? '#F472B6' : '#67E8F9') : '#0F172A';
        ctx.fillRect(x, y, 26, 30);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
