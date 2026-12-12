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

    const size = Math.min(height * 0.24, (width * 0.88) / Math.max(...lines.map((l) => l.length)) / 0.6);
    const gap = size * 1.25;
    const startY = height / 2 - ((lines.length - 1) * gap) / 2 - (footer ? size * 0.4 : 0);

    lines.forEach((line, index) => {
      ctx.font = `600 ${Math.round(size)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = '#F5EDE0';
      ctx.fillText(line, width / 2, startY + index * gap);
    });

    if (footer) {
      ctx.font = `500 ${Math.round(size * 0.34)}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = hexToRgba(accent, 0.9);
      ctx.fillText(footer.toUpperCase(), width / 2, height / 2 + ((lines.length - 1) * gap) / 2 + size * 0.95);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
