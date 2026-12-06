import { lstat, readdir, readFile } from 'node:fs/promises';
import { crc32 } from 'node:zlib';
import { projects } from './portfolio.js';
import { isProjectThumbnail, isProjectThumbnailPath, projectThumbnailPrefix } from './project-thumbnails.ts';

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
// Allow only still-image data, transparency and standard colour/density values.
const pngChunkLimits = new Map([
  ['IHDR', 13], ['PLTE', 768], ['IDAT', Infinity], ['IEND', 0], ['tRNS', 256],
  ['sRGB', 1], ['gAMA', 4], ['cHRM', 32], ['pHYs', 9], ['sBIT', 4], ['bKGD', 6],
]);
const webpChunks = new Set(['VP8 ', 'VP8L', 'VP8X', 'ALPH']);

function cleanPng(data) {
  if (!data.subarray(0, 8).equals(pngSignature)) return false;
  let hasPixels = false;
  for (let offset = 8; offset + 12 <= data.length;) {
    const size = data.readUInt32BE(offset);
    const chunk = data.toString('latin1', offset + 4, offset + 8);
    const next = offset + 12 + size;
    if (next > data.length || size > (pngChunkLimits.get(chunk) ?? -1)) return false;
    if (crc32(data.subarray(offset + 4, next - 4)) !== data.readUInt32BE(next - 4)) return false;
    if (chunk === 'IHDR' ? offset !== 8 || size !== 13 : offset === 8) return false;
    if (chunk === 'IDAT') hasPixels = true;
    if (chunk === 'IEND') return hasPixels && size === 0 && next === data.length;
    offset = next;
  }
  return false;
}

function cleanWebp(data) {
  if (data.length < 12 || data.toString('latin1', 0, 4) !== 'RIFF' ||
      data.readUInt32LE(4) !== data.length - 8 || data.toString('latin1', 8, 12) !== 'WEBP') return false;
  let frames = 0;
  let offset = 12;
  while (offset + 8 <= data.length) {
    const chunk = data.toString('latin1', offset, offset + 4);
    const size = data.readUInt32LE(offset + 4);
    const next = offset + 8 + size + size % 2;
    if (next > data.length || !webpChunks.has(chunk)) return false;
    if (chunk === 'VP8X' && (size !== 10 || (data.readUInt32LE(offset + 8) & ~0x10) !== 0)) return false;
    if (size % 2 && data[next - 1] !== 0) return false;
    if (chunk === 'VP8 ' || chunk === 'VP8L') {
      if (size < (chunk === 'VP8 ' ? 10 : 5)) return false;
      frames++;
    }
    offset = next;
  }
  return frames === 1 && offset === data.length;
}

const jpegFrames = new Set([0xc0, 0xc1, 0xc2]); // Baseline, extended and progressive DCT.
const jpegSegments = new Set([...jpegFrames, 0xc4, 0xdb, 0xdd, 0xda]); // Huffman, quantization, restart and scan.

function cleanJpeg(data) {
  if (data[0] !== 0xff || data[1] !== 0xd8) return false;
  let offset = 2;
  let inScan = false;
  let hasFrame = false;
  let hasScan = false;
  while (offset < data.length) {
    // Inside compressed pixels, skip to the next unescaped marker.
    if (inScan) offset = data.indexOf(0xff, offset);
    if (offset === -1 || data[offset++] !== 0xff) return false;
    while (data[offset] === 0xff) offset++;
    const marker = data[offset++];
    if (inScan && (marker === 0 || (marker >= 0xd0 && marker <= 0xd7))) continue;
    if (marker === 0xd9) return hasFrame && hasScan && offset === data.length;
    inScan = marker === 0xda;
    if (offset + 2 > data.length) return false;
    const size = data.readUInt16BE(offset);
    if (size < 2 || offset + size > data.length) return false;
    const header = data.toString('latin1', offset + 2, offset + 7);
    if (marker === 0xe0) {
      // Permit the basic JFIF header with no embedded preview.
      if (size !== 16 || header !== 'JFIF\0' || data.readUInt16BE(offset + 14) !== 0) return false;
    } else if (marker === 0xee) {
      if (size !== 14 || header !== 'Adobe') return false;
    } else if (!jpegSegments.has(marker)) {
      return false;
    }
    if (jpegFrames.has(marker)) hasFrame = true;
    if (inScan) hasScan = true;
    offset += size;
  }
  return false;
}

export async function validateProjectThumbnails(publicDir) {
  const directory = new URL('assets/projects/', publicDir);
  const referenced = new Map();
  for (const project of projects) {
    if (project.thumbnail == null) continue;
    if (!isProjectThumbnail(project.thumbnail)) {
      throw new Error(`Project "${project.id}" has an invalid thumbnail. Use a local image, a supported kind and alt text in both languages.`);
    }
    referenced.set(project.thumbnail.src, project.id);
  }

  const directoryInfo = await lstat(new URL('assets/projects', publicDir)).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (directoryInfo && !directoryInfo.isDirectory()) throw new Error('public/assets/projects/ must be a regular directory.');
  const entries = directoryInfo ? await readdir(directory, { withFileTypes: true }) : [];
  for (const entry of entries) {
    const path = projectThumbnailPrefix + entry.name;
    if (entry.name === '.gitkeep' && entry.isFile() && (await lstat(new URL(entry.name, directory))).size === 0) continue;
    if (!entry.isFile() || !isProjectThumbnailPath(path)) {
      throw new Error('public/assets/projects/ may contain only WebP, PNG and JPG images with lowercase file names.');
    }

    // Astro copies every public file, including images absent from the project records.
    const data = await readFile(new URL(entry.name, directory));
    const clean = path.endsWith('.webp') ? cleanWebp(data) : path.endsWith('.png') ? cleanPng(data) : cleanJpeg(data);
    if (!clean) throw new Error(`Project image "${path}" must be a still image in the matching format, exported without embedded metadata.`);
    referenced.delete(path);
  }
  for (const [path, id] of referenced) {
    throw new Error(`Project "${id}" thumbnail "${path}" is missing from public/assets/projects/.`);
  }
}
