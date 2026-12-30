const fs = require('fs');
const zlib = require('zlib');

function crc32(buf) {
  let table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c;
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function writePng(width, height, rgbaBuffer) {
  const rawData = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    rawData[y * (1 + width * 4)] = 0;
    rgbaBuffer.copy(rawData, y * (1 + width * 4) + 1, y * width * 4, (y + 1) * width * 4);
  }

  const deflated = zlib.deflateSync(rawData);
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6;
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const toCrc = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(toCrc), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdrData),
    makeChunk('IDAT', deflated),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function decodePng(filePath) {
  const buf = fs.readFileSync(filePath);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);

  let offset = 8;
  const idatChunks = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.slice(offset + 4, offset + 8).toString('ascii');
    if (type === 'IDAT') idatChunks.push(buf.slice(offset + 8, offset + 8 + len));
    offset += 12 + len;
  }

  const compressed = Buffer.concat(idatChunks);
  const uncompressed = zlib.inflateSync(compressed);

  const rgba = Buffer.alloc(width * height * 4);
  const stride = 1 + width * 4;
  let prevRow = null;

  function paeth(a, b, c) {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    if (pb <= pc) return b;
    return c;
  }

  for (let y = 0; y < height; y++) {
    const filter = uncompressed[y * stride];
    const row = Buffer.alloc(width * 4);
    for (let x = 0; x < width * 4; x++) {
      const rawByte = uncompressed[y * stride + 1 + x];
      const a = x >= 4 ? row[x - 4] : 0;
      const b = prevRow ? prevRow[x] : 0;
      const c = (prevRow && x >= 4) ? prevRow[x - 4] : 0;

      let val = 0;
      if (filter === 0) val = rawByte;
      else if (filter === 1) val = (rawByte + a) & 0xff;
      else if (filter === 2) val = (rawByte + b) & 0xff;
      else if (filter === 3) val = (rawByte + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) val = (rawByte + paeth(a, b, c)) & 0xff;

      row[x] = val;
    }
    row.copy(rgba, y * width * 4);
    prevRow = row;
  }

  return { width, height, rgba };
}

const { width, height, rgba } = decodePng('public/skillbase-logo.png');

// Real content bounds
const minX = 68, maxX = 955, minY = 207, maxY = 453;
const pad = 4;
const fullX1 = minX - pad;
const fullY1 = minY - pad;
const fullW = (maxX - minX + 1) + pad * 2;
const fullH = (maxY - minY + 1) + pad * 2;

// 1. Full cropped logo (Light mode: dark text)
const lightBuf = Buffer.alloc(fullW * fullH * 4);
for (let y = 0; y < fullH; y++) {
  for (let x = 0; x < fullW; x++) {
    const srcX = fullX1 + x;
    const srcY = fullY1 + y;
    const dstIdx = (y * fullW + x) * 4;
    if (srcX >= 0 && srcX < width && srcY >= 0 && srcY < height) {
      const srcIdx = (srcY * width + srcX) * 4;
      lightBuf[dstIdx] = rgba[srcIdx];
      lightBuf[dstIdx + 1] = rgba[srcIdx + 1];
      lightBuf[dstIdx + 2] = rgba[srcIdx + 2];
      lightBuf[dstIdx + 3] = rgba[srcIdx + 3];
    }
  }
}
fs.writeFileSync('public/skillbase-logo-light.png', writePng(fullW, fullH, lightBuf));
console.log('Saved public/skillbase-logo-light.png:', fullW, 'x', fullH);

// 2. Full cropped logo (Dark mode: text converted to white)
const darkBuf = Buffer.alloc(fullW * fullH * 4);
for (let y = 0; y < fullH; y++) {
  for (let x = 0; x < fullW; x++) {
    const srcX = fullX1 + x;
    const srcY = fullY1 + y;
    const dstIdx = (y * fullW + x) * 4;
    if (srcX >= 0 && srcX < width && srcY >= 0 && srcY < height) {
      const srcIdx = (srcY * width + srcX) * 4;
      let r = rgba[srcIdx];
      let g = rgba[srcIdx + 1];
      let b = rgba[srcIdx + 2];
      let a = rgba[srcIdx + 3];

      // In the text region (x > 280), if it's the dark navy text or grey subtitle, convert to white
      if (srcX > 280 && a > 10) {
        // "Skill" text is dark navy: r < 40, g < 40, b < 60
        // Subtitle text is grey: r,g,b < 120 and close to each other
        // "Base" text is vibrant blue: b > 180 and b - r > 80 (do NOT touch Base!)
        const isVibrantBlue = (b > 160 && (b - r) > 60);
        if (!isVibrantBlue) {
          // Convert dark navy / grey to white, preserving alpha
          r = 255;
          g = 255;
          b = 255;
        }
      }

      darkBuf[dstIdx] = r;
      darkBuf[dstIdx + 1] = g;
      darkBuf[dstIdx + 2] = b;
      darkBuf[dstIdx + 3] = a;
    }
  }
}
fs.writeFileSync('public/skillbase-logo-dark.png', writePng(fullW, fullH, darkBuf));
console.log('Saved public/skillbase-logo-dark.png:', fullW, 'x', fullH);

// 3. Icon only (3D S emblem, x: 68..280, y: 207..453)
const iconMinX = 68, iconMaxX = 280, iconMinY = 207, iconMaxY = 453;
const iconW = iconMaxX - iconMinX + 1;
const iconH = iconMaxY - iconMinY + 1;
// Make it a clean square with subtle padding
const sqSize = Math.max(iconW, iconH) + 12;
const sqBuf = Buffer.alloc(sqSize * sqSize * 4);
const offsetX = Math.floor((sqSize - iconW) / 2);
const offsetY = Math.floor((sqSize - iconH) / 2);

for (let y = 0; y < iconH; y++) {
  for (let x = 0; x < iconW; x++) {
    const srcX = iconMinX + x;
    const srcY = iconMinY + y;
    const dstIdx = ((offsetY + y) * sqSize + (offsetX + x)) * 4;
    const srcIdx = (srcY * width + srcX) * 4;
    sqBuf[dstIdx] = rgba[srcIdx];
    sqBuf[dstIdx + 1] = rgba[srcIdx + 1];
    sqBuf[dstIdx + 2] = rgba[srcIdx + 2];
    sqBuf[dstIdx + 3] = rgba[srcIdx + 3];
  }
}
fs.writeFileSync('public/skillbase-icon.png', writePng(sqSize, sqSize, sqBuf));
console.log('Saved public/skillbase-icon.png:', sqSize, 'x', sqSize);
