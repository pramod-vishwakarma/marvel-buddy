'use strict';

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const SIZE = 128;
const cx = 64;
const cy = 68;
const R = 52;

const crcTable = [];
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function px(x, y) {
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist > R) {
    return [0, 0, 0, 0];
  }
  let r = 217;
  let g = 44;
  let b = 59;
  if (dist > 47) {
    r = 160;
    g = 23;
    b = 34;
  }
  const webOffset = Math.abs(dx) % 17;
  const webRow = Math.abs(dy - 6) % 17;
  if ((webOffset < 1.6 || webRow < 1.6) && dist > 4) {
    r = 20;
    g = 20;
    b = 26;
  }
  for (const side of [-1, 1]) {
    const ex = 64 + side * 17;
    const ey = 62;
    const dx = x - ex;
    const dy = y - ey;
    const theta = (18 * Math.PI / 180) * side;
    const rx = dx * Math.cos(theta) + dy * Math.sin(theta);
    const ry = -dx * Math.sin(theta) + dy * Math.cos(theta);
    const e = (rx * rx) / (13 * 13) + (ry * ry) / (7.2 * 7.2);
    if (e <= 0.72) {
      return [244, 244, 244, 255];
    }
    if (e <= 1) {
      return [28, 28, 34, 255];
    }
  }
  return [r, g, b, 255];
}

const raw = Buffer.alloc(SIZE * (SIZE * 4 + 1));
for (let y = 0; y < SIZE; y += 1) {
  const rowStart = y * (SIZE * 4 + 1);
  raw[rowStart] = 0;
  for (let x = 0; x < SIZE; x += 1) {
    const [r, g, b, a] = px(x, y);
    const o = rowStart + 1 + x * 4;
    raw[o] = r;
    raw[o + 1] = g;
    raw[o + 2] = b;
    raw[o + 3] = a;
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8;
ihdr[9] = 6;
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = path.join(__dirname, '..', 'icon.png');
fs.writeFileSync(out, png);
console.log('wrote', out, png.length, 'bytes');
