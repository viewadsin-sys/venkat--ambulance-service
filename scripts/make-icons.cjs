// Makes the site icons from one drawing: red rounded square with a white cross.
// Run once with `node scripts/make-icons.cjs`. It writes into public/.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const outDir = path.resolve(__dirname, '..', 'public');
const RED = [0xd9, 0x23, 0x32];
const WHITE = [255, 255, 255];

// Is the point inside a rectangle with rounded corners? (unit coords 0..1)
function inRoundedRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function inCross(x, y) {
  return (
    inRoundedRect(x, y, 0.4, 0.17, 0.6, 0.83, 0.035) ||
    inRoundedRect(x, y, 0.17, 0.4, 0.83, 0.6, 0.035)
  );
}

// Draws the icon at one size. radius = corner radius (0 = square edges, for iOS).
function draw(size, radius) {
  const SS = 4;
  const px = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let base = 0;
      let cross = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const u = (x + (sx + 0.5) / SS) / size;
          const v = (y + (sy + 0.5) / SS) / size;
          if (inRoundedRect(u, v, 0, 0, 1, 1, radius)) {
            base++;
            if (inCross(u, v)) cross++;
          }
        }
      }
      const total = SS * SS;
      const alpha = base / total;
      const w = base ? cross / base : 0;
      const i = (y * size + x) * 4;
      px[i] = Math.round(RED[0] * (1 - w) + WHITE[0] * w);
      px[i + 1] = Math.round(RED[1] * (1 - w) + WHITE[1] * w);
      px[i + 2] = Math.round(RED[2] * (1 - w) + WHITE[2] * w);
      px[i + 3] = Math.round(alpha * 255);
    }
  }
  return px;
}

const crcTable = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function png(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bits per channel
  ihdr[9] = 6; // RGBA
  const row = size * 4 + 1;
  const raw = Buffer.alloc(size * row);
  for (let y = 0; y < size; y++) {
    raw[y * row] = 0; // no filter
    rgba.copy(raw, y * row + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function ico(pngData) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  const entry = Buffer.alloc(16);
  entry[0] = 32;
  entry[1] = 32;
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngData.length, 8);
  entry.writeUInt32LE(22, 12); // offset after header + entry
  return Buffer.concat([header, entry, pngData]);
}

const png16 = png(16, draw(16, 0.22 * 16 / 16));
const png32 = png(32, draw(32, 0.22));
const apple = png(180, draw(180, 0));

fs.writeFileSync(path.join(outDir, 'favicon-16.png'), png16);
fs.writeFileSync(path.join(outDir, 'favicon-32.png'), png32);
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), apple);
fs.writeFileSync(path.join(outDir, 'favicon.ico'), ico(png32));

console.log('wrote favicon-16.png, favicon-32.png, apple-touch-icon.png, favicon.ico');
