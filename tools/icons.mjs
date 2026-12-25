// Generates minimalist archival index-card PNG icons for Serendipity Log (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSlate = [0x2d, 0x4a, 0x5e];    // archival observatory slate
const cardBack = [0xe4, 0xe0, 0xd4];   // subtle stacked card edge
const cardPaper = [0xfa, 0xf9, 0xf5];  // crisp index card white
const ink = [0x1e, 0x23, 0x29];        // deep iron ink
const ruleRed = [0x9a, 0x48, 0x3e];    // restrained catalog card red line
const brass = [0xb0, 0x7c, 0x42];      // antique brass glint

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSlate;

      // Subtle rotated back card
      const cos = Math.cos(-0.09), sin = Math.sin(-0.09);
      const bu = u * cos - v * sin + 0.016;
      const bv = u * sin + v * cos + 0.01;
      const dBack = sdRoundedBox(bu, bv, 0.28, 0.24, 0.032);
      if (dBack < aa) col = blend(col, cardBack, 0.52 * (0.5 - dBack / aa + 0.5));

      // Front index card (horizontal archival proportion)
      const dCard = sdRoundedBox(u, v, 0.295, 0.235, 0.032);
      col = blend(col, cardPaper, 0.5 - dCard / (aa * 1.2));

      if (dCard < aa) {
        // Restrained red catalog header rule inside card
        const dRule = sdSegment(u, v, -0.245, -0.135, 0.245, -0.135) - 0.008;
        if (dRule < aa) col = blend(col, ruleRed, 0.65 * (0.5 - dRule / aa));

        // Top left monospace-like catalog tick
        const dTick = sdSegment(u, v, -0.22, -0.18, -0.09, -0.18) - 0.01;
        if (dTick < aa) col = blend(col, bgSlate, 0.72 * (0.5 - dTick / aa));

        // Central minimal fork (serendipity path): trunk -> straight faint path & brass detour
        const dTrunk = sdSegment(u, v, -0.15, 0.05, -0.03, 0.05) - 0.014;
        const dMain = sdSegment(u, v, -0.03, 0.05, 0.14, 0.05) - 0.011;
        const dFork = sdSegment(u, v, -0.03, 0.05, 0.10, -0.055) - 0.014;
        const dDot = Math.hypot(u - 0.125, v + 0.072) - 0.032;
        const dOrigin = Math.hypot(u + 0.155, v - 0.05) - 0.018;

        if (dMain < aa) col = blend(col, ink, 0.36 * (0.5 - dMain / aa));
        if (dTrunk < aa) col = blend(col, ink, 0.85 * (0.5 - dTrunk / aa));
        if (dOrigin < aa) col = blend(col, ink, 0.85 * (0.5 - dOrigin / aa));
        if (dFork < aa) col = blend(col, brass, 0.92 * (0.5 - dFork / aa));
        if (dDot < aa) col = blend(col, brass, 0.98 * (0.5 - dDot / aa));

        // Lower archive reference lines
        const dRef1 = sdSegment(u, v, -0.22, 0.145, 0.12, 0.145) - 0.009;
        if (dRef1 < aa) col = blend(col, ink, 0.25 * (0.5 - dRef1 / aa));
      }

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
