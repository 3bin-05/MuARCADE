import * as THREE from 'three';

export type PanelOptions = {
  lines: string[];
  footer?: string;
  accent?: string;
  bg?: string;
  width?: number;
  height?: number;
  border?: boolean;
  glow?: boolean;
};

/** Draw a lit sign or screen as a canvas texture, so the arcade needs no image assets. */
export function makePanelTexture({
  lines,
  footer,
  accent = '#E89B2D',
  bg = '#0B0B0D',
  width = 512,
  height = 512,
  border = true,
  glow = true,
}: PanelOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    if (glow) {
      const wash = ctx.createRadialGradient(width / 2, height * 0.45, 8, width / 2, height / 2, width * 0.9);
      wash.addColorStop(0, hexToRgba(accent, 0.4));
      wash.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);
    }

    if (border) {
      ctx.strokeStyle = hexToRgba(accent, 0.55);
      ctx.lineWidth = Math.max(2, width * 0.008);
      ctx.strokeRect(width * 0.04, width * 0.04, width - width * 0.08, height - width * 0.08);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = hexToRgba(accent, 0.85);
    ctx.shadowBlur = width * 0.02;

    const size = Math.min(height * 0.21, (width * 0.86) / Math.max(...lines.map((l) => l.length)) / 0.62);
    const gap = size * 1.25;
    const startY = height / 2 - ((lines.length - 1) * gap) / 2 - (footer ? size * 0.25 : 0);

    lines.forEach((line, index) => {
      ctx.font = `600 ${Math.round(size)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = '#F5EDE0';
      ctx.fillText(line, width / 2, startY + index * gap);
    });

    if (footer) {
      ctx.font = `500 ${Math.round(size * 0.34)}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = hexToRgba(accent, 0.9);
      const footerY = Math.min(height * 0.93, height / 2 + ((lines.length - 1) * gap) / 2 + size * 0.95);
      ctx.fillText(footer.toUpperCase(), width / 2, footerY);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

/* ---------- Repeating surface textures for the arcade interior ---------- */

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d') };
}

function toTexture(canvas: HTMLCanvasElement, repeat?: [number, number]) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  if (repeat) texture.repeat.set(repeat[0], repeat[1]);
  return texture;
}

/** Small deterministic noise, so the textures look the same on every load. */
function noise(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

let floor: THREE.CanvasTexture | null = null;

/** Polished stone tiles with thin gold seams, used by the corridor and the lounge. */
export function floorTexture() {
  if (floor) return floor;
  const { canvas, ctx } = makeCanvas(512, 512);
  if (ctx) {
    const rand = noise(7);
    const tiles = ['#1b1b22', '#20202a', '#17171d', '#1d1d25'];
    ctx.fillStyle = '#101014';
    ctx.fillRect(0, 0, 512, 512);

    for (let col = 0; col < 4; col += 1) {
      for (let row = 0; row < 4; row += 1) {
        const x = col * 128;
        const y = row * 128;
        ctx.fillStyle = tiles[(col * 3 + row * 5) % tiles.length];
        ctx.fillRect(x + 2, y + 2, 124, 124);

        const sheen = ctx.createLinearGradient(x, y, x + 128, y + 128);
        sheen.addColorStop(0, 'rgba(255,255,255,0.07)');
        sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
        sheen.addColorStop(1, 'rgba(0,0,0,0.22)');
        ctx.fillStyle = sheen;
        ctx.fillRect(x + 2, y + 2, 124, 124);

        for (let fleck = 0; fleck < 26; fleck += 1) {
          ctx.fillStyle = `rgba(255,246,232,${0.015 + rand() * 0.03})`;
          ctx.fillRect(x + 4 + rand() * 120, y + 4 + rand() * 120, 2, 2);
        }
      }
    }

    ctx.strokeStyle = 'rgba(232,155,45,0.16)';
    ctx.lineWidth = 2;
    for (let line = 0; line <= 4; line += 1) {
      ctx.beginPath();
      ctx.moveTo(line * 128, 0);
      ctx.lineTo(line * 128, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, line * 128);
      ctx.lineTo(512, line * 128);
      ctx.stroke();
    }
  }
  floor = toTexture(canvas);
  return floor;
}

let wood: THREE.CanvasTexture | null = null;

/** Dark vertical planks for the wainscot and beams. */
export function woodTexture() {
  if (wood) return wood;
  const { canvas, ctx } = makeCanvas(512, 512);
  if (ctx) {
    const rand = noise(19);
    ctx.fillStyle = '#2c2119';
    ctx.fillRect(0, 0, 512, 512);

    for (let plank = 0; plank < 8; plank += 1) {
      const x = plank * 64;
      ctx.fillStyle = plank % 2 ? '#33261c' : '#2b2018';
      ctx.fillRect(x, 0, 62, 512);

      for (let grain = 0; grain < 9; grain += 1) {
        ctx.strokeStyle = `rgba(0,0,0,${0.08 + rand() * 0.12})`;
        ctx.lineWidth = 1 + rand() * 1.6;
        ctx.beginPath();
        const startX = x + 6 + rand() * 50;
        ctx.moveTo(startX, 0);
        ctx.bezierCurveTo(startX + rand() * 10 - 5, 170, startX + rand() * 12 - 6, 340, startX + rand() * 8 - 4, 512);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(240,192,120,0.05)';
      ctx.fillRect(x + 3, 0, 3, 512);
    }

    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 3;
    for (let plank = 0; plank <= 8; plank += 1) {
      ctx.beginPath();
      ctx.moveTo(plank * 64, 0);
      ctx.lineTo(plank * 64, 512);
      ctx.stroke();
    }
  }
  wood = toTexture(canvas);
  return wood;
}

let shoji: THREE.CanvasTexture | null = null;

/** Paper screen with a wooden lattice, lit from behind. */
export function shojiTexture() {
  if (shoji) return shoji;
  const { canvas, ctx } = makeCanvas(512, 768);
  if (ctx) {
    const paper = ctx.createRadialGradient(256, 330, 40, 256, 384, 520);
    paper.addColorStop(0, '#f7efdf');
    paper.addColorStop(0.6, '#e7d9c1');
    paper.addColorStop(1, '#c9b79b');
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, 512, 768);

    // Faint paper fibres.
    const rand = noise(31);
    for (let fibre = 0; fibre < 240; fibre += 1) {
      ctx.strokeStyle = `rgba(120,98,70,${0.04 + rand() * 0.05})`;
      ctx.lineWidth = 1;
      const x = rand() * 512;
      const y = rand() * 768;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + rand() * 20 - 10, y + rand() * 20 - 10);
      ctx.stroke();
    }

    ctx.strokeStyle = '#2a2018';
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, 496, 752);
    ctx.lineWidth = 8;
    for (let column = 1; column < 4; column += 1) {
      ctx.beginPath();
      ctx.moveTo(column * 128, 8);
      ctx.lineTo(column * 128, 760);
      ctx.stroke();
    }
    for (let row = 1; row < 7; row += 1) {
      ctx.beginPath();
      ctx.moveTo(8, row * 108);
      ctx.lineTo(504, row * 108);
      ctx.stroke();
    }
  }
  shoji = toTexture(canvas);
  return shoji;
}

let paper: THREE.CanvasTexture | null = null;

/** Ribbed paper for the hanging lanterns. */
export function lanternTexture() {
  if (paper) return paper;
  const { canvas, ctx } = makeCanvas(256, 256);
  if (ctx) {
    const glow = ctx.createLinearGradient(0, 0, 0, 256);
    glow.addColorStop(0, '#c98f52');
    glow.addColorStop(0.5, '#f5dcb2');
    glow.addColorStop(1, '#c98f52');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(96,58,28,0.35)';
    ctx.lineWidth = 3;
    for (let rib = 8; rib < 256; rib += 16) {
      ctx.beginPath();
      ctx.moveTo(0, rib);
      ctx.lineTo(256, rib);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(96,58,28,0.28)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 256);
    ctx.stroke();
  }
  paper = toTexture(canvas);
  return paper;
}

let tatami: THREE.CanvasTexture | null = null;

/** Woven rush mat with a dark cloth border. */
export function tatamiTexture() {
  if (tatami) return tatami;
  const { canvas, ctx } = makeCanvas(512, 512);
  if (ctx) {
    ctx.fillStyle = '#3b3f31';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 512; row += 8) {
      ctx.fillStyle = row % 16 === 0 ? 'rgba(214,205,160,0.13)' : 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, row, 512, 4);
    }
    for (let column = 0; column < 512; column += 26) {
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(column, 0, 2, 512);
    }
    ctx.strokeStyle = '#191a16';
    ctx.lineWidth = 26;
    ctx.strokeRect(13, 13, 486, 486);
  }
  tatami = toTexture(canvas);
  return tatami;
}

let noren: THREE.CanvasTexture | null = null;

/** Indigo doorway curtain with the μ mark. */
export function norenTexture() {
  if (noren) return noren;
  const { canvas, ctx } = makeCanvas(256, 384);
  if (ctx) {
    ctx.fillStyle = '#1a2028';
    ctx.fillRect(0, 0, 256, 384);
    const rand = noise(53);
    for (let thread = 0; thread < 160; thread += 1) {
      ctx.fillStyle = `rgba(255,255,255,${0.02 + rand() * 0.02})`;
      ctx.fillRect(rand() * 256, 0, 1, 384);
    }
    ctx.strokeStyle = 'rgba(232,155,45,0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, 236, 364);
    ctx.fillStyle = '#F0C078';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 132px Georgia, serif';
    ctx.fillText('μ', 128, 150);
    ctx.font = '500 30px Inter, system-ui, sans-serif';
    ctx.fillText('ARCADE', 128, 246);
    ctx.fillStyle = 'rgba(232,180,160,0.75)';
    ctx.font = '500 22px Inter, system-ui, sans-serif';
    ctx.fillText('GAME HALL', 128, 300);
  }
  noren = toTexture(canvas);
  return noren;
}

let vending: THREE.CanvasTexture | null = null;

/** Drinks machine face: warm glow, rows of cans, price strip. */
export function vendingTexture() {
  if (vending) return vending;
  const { canvas, ctx } = makeCanvas(384, 768);
  if (ctx) {
    ctx.fillStyle = '#1a1a20';
    ctx.fillRect(0, 0, 384, 768);

    const glow = ctx.createLinearGradient(0, 0, 0, 520);
    glow.addColorStop(0, 'rgba(245,237,224,0.95)');
    glow.addColorStop(1, 'rgba(200,187,168,0.35)');
    ctx.fillStyle = glow;
    ctx.fillRect(24, 40, 336, 470);

    const cans = ['#E8B4A0', '#F0C078', '#E89B2D', '#9B6B9E', '#C8BBA8', '#d97b56'];
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 4; column += 1) {
        const x = 40 + column * 80;
        const y = 64 + row * 150;
        ctx.fillStyle = cans[(row * 3 + column) % cans.length];
        ctx.fillRect(x, y, 52, 108);
        ctx.fillStyle = 'rgba(10,10,12,0.25)';
        ctx.fillRect(x + 6, y + 14, 40, 6);
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fillRect(x + 8, y, 6, 108);
      }
    }

    ctx.fillStyle = '#0e0e12';
    ctx.fillRect(24, 534, 336, 92);
    ctx.fillStyle = '#E89B2D';
    ctx.font = '600 34px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('μ DRINKS', 192, 590);
    ctx.fillStyle = 'rgba(245,237,224,0.75)';
    ctx.font = '500 20px Inter, system-ui, sans-serif';
    ctx.fillText('HOT · COLD', 192, 620);

    ctx.fillStyle = '#121217';
    ctx.fillRect(24, 646, 336, 86);
    ctx.fillStyle = 'rgba(240,192,120,0.55)';
    ctx.fillRect(150, 692, 84, 10);
  }
  vending = toTexture(canvas);
  return vending;
}

let banner: THREE.CanvasTexture | null = null;

/** Hanging cloth banner with stacked letters. */
export function bannerTexture() {
  if (banner) return banner;
  const { canvas, ctx } = makeCanvas(256, 768);
  if (ctx) {
    ctx.fillStyle = '#efe2cc';
    ctx.fillRect(0, 0, 256, 768);
    ctx.fillStyle = 'rgba(120,96,66,0.12)';
    ctx.fillRect(0, 0, 256, 768);
    ctx.strokeStyle = 'rgba(232,155,45,0.8)';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 232, 744);

    ctx.fillStyle = '#8f2f24';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 92px Georgia, serif';
    ctx.fillText('μ', 128, 92);

    ctx.fillStyle = '#3a2c1c';
    ctx.font = '600 54px Georgia, serif';
    'ARCADE'.split('').forEach((letter, index) => {
      ctx.fillText(letter, 128, 190 + index * 84);
    });
  }
  banner = toTexture(canvas);
  return banner;
}

let court: THREE.CanvasTexture | null = null;

/** Worn stone slabs for the entrance court, warm grout between them. */
export function courtTexture() {
  if (court) return court;
  const { canvas, ctx } = makeCanvas(512, 512);
  if (ctx) {
    const rand = noise(211);
    const shades = ['#25262e', '#1f2027', '#2a2b34', '#22232a'];
    ctx.fillStyle = '#15161b';
    ctx.fillRect(0, 0, 512, 512);

    for (let row = 0; row < 4; row += 1) {
      const y = row * 128;
      const offset = row % 2 === 0 ? 0 : 64;
      for (let col = -1; col < 4; col += 1) {
        const x = col * 128 + offset;
        ctx.fillStyle = shades[(row * 3 + col + 4) % shades.length];
        ctx.fillRect(x + 3, y + 3, 120, 120);

        const sheen = ctx.createLinearGradient(x, y, x + 120, y + 120);
        sheen.addColorStop(0, 'rgba(255,250,240,0.05)');
        sheen.addColorStop(1, 'rgba(0,0,0,0.2)');
        ctx.fillStyle = sheen;
        ctx.fillRect(x + 3, y + 3, 120, 120);

        for (let fleck = 0; fleck < 18; fleck += 1) {
          ctx.fillStyle = `rgba(245,237,224,${0.02 + rand() * 0.03})`;
          ctx.fillRect(x + 6 + rand() * 112, y + 6 + rand() * 112, 2, 2);
        }
      }
    }

    ctx.strokeStyle = 'rgba(200,187,168,0.1)';
    ctx.lineWidth = 2;
    for (let line = 0; line <= 4; line += 1) {
      ctx.beginPath();
      ctx.moveTo(line * 128, 0);
      ctx.lineTo(line * 128, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, line * 128);
      ctx.lineTo(512, line * 128);
      ctx.stroke();
    }
  }
  court = toTexture(canvas);
  return court;
}

let gravel: THREE.CanvasTexture | null = null;

/** Raked gravel with ripple lines, for the garden beds of the court. */
export function gravelTexture() {
  if (gravel) return gravel;
  const { canvas, ctx } = makeCanvas(512, 512);
  if (ctx) {
    const rand = noise(307);
    ctx.fillStyle = '#2a2a2f';
    ctx.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 16) {
      ctx.fillStyle = 'rgba(245,237,224,0.07)';
      ctx.fillRect(0, y, 512, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(0, y + 2, 512, 3);
    }

    for (let stone = 0; stone < 1400; stone += 1) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(200,187,168,0.16)' : 'rgba(0,0,0,0.22)';
      ctx.fillRect(rand() * 512, rand() * 512, 2 + rand() * 2, 2);
    }
  }
  gravel = toTexture(canvas);
  return gravel;
}

let fence: THREE.CanvasTexture | null = null;

/** See-through bamboo fence with two rails. */
export function bambooFenceTexture() {
  if (fence) return fence;
  const { canvas, ctx } = makeCanvas(256, 256);
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);

    for (let x = 0; x < 256; x += 26) {
      ctx.fillStyle = '#34372a';
      ctx.fillRect(x, 0, 19, 256);
      ctx.fillStyle = 'rgba(245,237,224,0.06)';
      ctx.fillRect(x + 13, 0, 4, 256);
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.fillRect(x, 0, 3, 256);
      ctx.fillStyle = '#24261b';
      ctx.fillRect(x, 62, 19, 7);
      ctx.fillRect(x, 176, 19, 7);
    }

    ctx.fillStyle = '#282b1e';
    ctx.fillRect(0, 24, 256, 12);
    ctx.fillRect(0, 214, 256, 12);
  }
  fence = toTexture(canvas);
  return fence;
}

let scroll: THREE.CanvasTexture | null = null;

/** Paper wall scroll with an ink circle and a red seal. */
export function scrollTexture() {
  if (scroll) return scroll;
  const { canvas, ctx } = makeCanvas(256, 768);
  if (ctx) {
    ctx.fillStyle = '#efe3cd';
    ctx.fillRect(0, 0, 256, 768);
    ctx.fillStyle = 'rgba(120,96,66,0.1)';
    ctx.fillRect(0, 0, 256, 768);

    const rand = noise(409);
    for (let fibre = 0; fibre < 180; fibre += 1) {
      ctx.fillStyle = `rgba(90,70,46,${0.05 + rand() * 0.05})`;
      ctx.fillRect(rand() * 256, rand() * 768, 1, 2 + rand() * 8);
    }

    ctx.strokeStyle = 'rgba(24,20,16,0.85)';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.arc(128, 250, 74, Math.PI * 0.75, Math.PI * 2.55);
    ctx.stroke();

    ctx.fillStyle = 'rgba(24,20,16,0.82)';
    for (let mark = 0; mark < 5; mark += 1) {
      ctx.fillRect(96, 400 + mark * 62, 64, 12);
    }

    ctx.fillStyle = '#9b3a2c';
    ctx.fillRect(92, 640, 44, 44);
    ctx.fillStyle = '#efe3cd';
    ctx.font = '600 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('μ', 114, 663);
  }
  scroll = toTexture(canvas);
  return scroll;
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
