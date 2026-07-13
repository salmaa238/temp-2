const STOP_LIGHTNESS_OFFSET = {
  50: +0.62,
  100: +0.55,
  200: +0.45,
  300: +0.32,
  400: +0.18,
  500: +0.08,
  600: 0.0,
  700: -0.06,
  800: -0.12,
  900: -0.18,
};

const STOP_SATURATION_FACTOR = {
  50: 0.25,
  100: 0.40,
  200: 0.55,
  300: 0.70,
  400: 0.85,
  500: 0.95,
  600: 1.00,
  700: 1.00,
  800: 0.98,
  900: 0.95,
};

export function applyThemeFromRestaurant(restaurant) {
  if (!restaurant) return;
  const rgb = parsePrimary(restaurant);
  if (!rgb) return;

  const [r, g, b] = rgb;
  const [h, s, l] = rgbToHsl(r, g, b);
  const root = document.documentElement;
  for (const stop of Object.keys(STOP_LIGHTNESS_OFFSET)) {
    const targetL = clamp(l + STOP_LIGHTNESS_OFFSET[stop], 0.05, 0.97);
    const targetS = clamp(s * STOP_SATURATION_FACTOR[stop], 0, 1);
    const [rr, gg, bb] = hslToRgb(h, targetS, targetL);
    root.style.setProperty(`--brand-${stop}`, `${rr} ${gg} ${bb}`);
  }
  root.style.setProperty('--brand-primary-rgb', `${r} ${g} ${b}`);
}

function parsePrimary(restaurant) {
  const rgb = restaurant?.theme?.primary_rgb;
  if (typeof rgb === 'string' && rgb.trim()) {
    const parts = rgb.trim().split(/[\s,]+/).map((n) => parseInt(n, 10));
    if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) return parts;
  }

  const hex = restaurant?.theme?.primary;
  if (typeof hex === 'string') {
    const m = hex.replace(/^#/, '').match(/^([0-9a-fA-F]{6})$/);
    if (m) {
      return [
        parseInt(m[1].slice(0, 2), 16),
        parseInt(m[1].slice(2, 4), 16),
        parseInt(m[1].slice(4, 6), 16),
      ];
    }
  }
  return null;
}

function clamp(n, lo, hi) {
  return Math.min(hi, Math.max(lo, n));
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h /= 360;
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
