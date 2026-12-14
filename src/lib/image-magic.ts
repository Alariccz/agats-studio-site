export interface DetectedImage {
  mime: "image/jpeg" | "image/png" | "image/webp" | "image/avif" | "image/gif";
  ext: ".jpg" | ".png" | ".webp" | ".avif" | ".gif";
}

function readAscii(buf: Uint8Array, start: number, end: number): string {
  let out = "";
  for (let i = start; i < end; i++) {
    out += String.fromCharCode(buf[i]);
  }
  return out;
}

export function detectImageType(buf: Uint8Array): DetectedImage | null {
  const len = buf.length;

  // JPEG
  if (len >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: "image/jpeg", ext: ".jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    len >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { mime: "image/png", ext: ".png" };
  }

  // GIF: GIF87a or GIF89a
  if (len >= 6) {
    const header = readAscii(buf, 0, 6);
    if (header === "GIF87a" || header === "GIF89a") {
      return { mime: "image/gif", ext: ".gif" };
    }
  }

  // WebP: RIFF....WEBP
  if (
    len >= 12 &&
    readAscii(buf, 0, 4) === "RIFF" &&
    readAscii(buf, 8, 12) === "WEBP"
  ) {
    return { mime: "image/webp", ext: ".webp" };
  }

  // AVIF (ISO BMFF ftyp box with major or compatible brand avif/avis)
  if (len >= 12 && readAscii(buf, 4, 8) === "ftyp") {
    const boxSize =
      ((buf[0] << 24) >>> 0) | (buf[1] << 16) | (buf[2] << 8) | buf[3];
    const limit = Math.min(len, Math.max(16, boxSize), 64);
    const majorBrand = readAscii(buf, 8, 12);
    if (majorBrand === "avif" || majorBrand === "avis") {
      return { mime: "image/avif", ext: ".avif" };
    }
    for (let offset = 16; offset + 4 <= limit; offset += 4) {
      const brand = readAscii(buf, offset, offset + 4);
      if (brand === "avif" || brand === "avis") {
        return { mime: "image/avif", ext: ".avif" };
      }
    }
  }

  return null;
}
