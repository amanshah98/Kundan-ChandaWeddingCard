import fs from 'fs';
import zlib from 'zlib';

function createPng(width, height) {
  // RGB pixels (3 bytes per pixel) + 1 filter byte per row
  const rowLength = 1 + width * 3;
  const rawData = Buffer.alloc(rowLength * height);

  for (let y = 0; y < height; y++) {
    const rowStart = y * rowLength;
    rawData[rowStart] = 0; // Filter type 0 (None)
    const t = y / height;
    
    // Maroon gradient from #741B30 (116, 27, 48) to #35131B (53, 19, 27)
    const r = Math.round(116 * (1 - t * 0.5));
    const g = Math.round(27 * (1 - t * 0.3));
    const b = Math.round(48 * (1 - t * 0.4));

    for (let x = 0; x < width; x++) {
      const px = rowStart + 1 + x * 3;
      // Border check (royal gold border)
      const isOuterBorder = (x >= 30 && x <= 1170 && (y === 30 || y === 600)) ||
                            (y >= 30 && y <= 600 && (x === 30 || x === 1170));
      const isInnerBorder = (x >= 45 && x <= 1155 && (y === 45 || y === 585)) ||
                            (y >= 45 && y <= 585 && (x === 45 || x === 1155));

      if (isOuterBorder || isInnerBorder) {
        rawData[px] = 197;     // Antique Gold #C5A059
        rawData[px + 1] = 160;
        rawData[px + 2] = 89;
      } else {
        rawData[px] = r;
        rawData[px + 1] = g;
        rawData[px + 2] = b;
      }
    }
  }

  const compressed = zlib.deflateSync(rawData);

  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR Chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // 8-bit depth
  ihdrData.writeUInt8(2, 9); // Color type 2 (Truecolor RGB)
  ihdrData.writeUInt8(0, 10); // Compression
  ihdrData.writeUInt8(0, 11); // Filter
  ihdrData.writeUInt8(0, 12); // Interlace
  const ihdrChunk = makeChunk('IHDR', ihdrData);

  // IDAT Chunk
  const idatChunk = makeChunk('IDAT', compressed);

  // IEND Chunk
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function makeChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(8 + len + 4);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  const crc = crc32(Buffer.concat([Buffer.from(type, 'ascii'), data]));
  chunk.writeInt32BE(crc, 8 + len);
  return chunk;
}

function crc32(buf) {
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return crc ^ -1;
}

const pngBuffer = createPng(1200, 630);
fs.writeFileSync('./public/kundan-weds-chanda-share.png', pngBuffer);
console.log('Successfully generated public/kundan-weds-chanda-share.png (' + pngBuffer.length + ' bytes)');
