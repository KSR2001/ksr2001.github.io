let cachedTexture: Promise<ImageData> | undefined;

export function earthTexture() {
  return cachedTexture ??= pictureData().catch((error: unknown) => {
    cachedTexture = undefined;
    throw error;
  });
}

async function pictureData() {
  const picture = new Image();
  picture.src = '/assets/globe/blue-marble-july-2004.webp';
  await picture.decode();
  const canvas = document.createElement('canvas');
  canvas.width = picture.naturalWidth;
  canvas.height = picture.naturalHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Earth texture decoding is unavailable.');
  context.drawImage(picture, 0, 0);
  return context.getImageData(0, 0, canvas.width, canvas.height);
}

const tau = 2 * Math.PI;
const tilt = .15;
const latitude = .13;
const cosTilt = Math.cos(tilt), sinTilt = Math.sin(tilt);
const cosLat = Math.cos(latitude), sinLat = Math.sin(latitude);

export function earthSurface(texture: ImageData, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d')!;
  const pixels = context.createImageData(size, size);
  const surfacePixels = size * size;
  const screenIndices = new Uint32Array(surfacePixels);
  const longitudes = new Float32Array(surfacePixels);
  const sourceRows = new Uint32Array(surfacePixels);
  const verticalWeights = new Float32Array(surfacePixels);
  const sunlight = new Float32Array(surfacePixels);
  const air = new Uint8Array(surfacePixels);
  const { width, height, data: source } = texture;
  const stride = 4 * width;
  let visiblePixels = 0;

  // Surface normals, latitude and lighting stay fixed as the map turns beneath them.
  for (let row = 0; row < size; row++) {
    const y = (row + .5) * 2 / size - 1;
    for (let column = 0; column < size; column++) {
      const x = (column + .5) * 2 / size - 1;
      const squared = x * x + y * y;
      if (squared >= 1) continue;
      const z = Math.sqrt(1 - squared);
      const screenX = x * cosTilt + y * sinTilt;
      const screenY = y * cosTilt - x * sinTilt;
      const north = z * sinLat - screenY * cosLat;
      const forward = z * cosLat + screenY * sinLat;
      const u = (.5 + Math.atan2(screenX, forward) / tau) * width;
      const v = Math.max(0, Math.min(height - 1.001, (.5 - Math.asin(north) / Math.PI) * height - .5));
      const rowIndex = Math.floor(v);
      const index = visiblePixels++;
      const screen = (row * size + column) * 4;
      const cosine = -.54 * x - .56 * y + .63 * z;
      const penumbra = Math.max(0, Math.min(1, (cosine + .16) / .4));
      const daylight = penumbra * penumbra * (3 - 2 * penumbra);
      screenIndices[index] = screen;
      longitudes[index] = u;
      sourceRows[index] = rowIndex * stride;
      verticalWeights[index] = v - rowIndex;
      sunlight[index] = .13 + daylight * (.63 + .36 * Math.max(0, cosine));
      air[index] = Math.round(5 + (1 - z) ** 3.2 * (14 + 108 * daylight));
      pixels.data[screen + 3] = Math.round(255 * Math.min(1, (1 - Math.sqrt(squared)) * size / 2));
    }
  }

  return function paintSurface(rotation: number) {
    const offset = ((1.036 - rotation % 1) % 1) * width;
    for (let index = 0; index < visiblePixels; index++) {
      const u = longitudes[index]! + offset;
      const whole = Math.floor(u);
      const west = whole % width;
      const east = (west + 1) % width;
      const westIndex = sourceRows[index]! + west * 4;
      const eastIndex = sourceRows[index]! + east * 4;
      const vx = u - whole, vy = verticalWeights[index]!;
      const light = sunlight[index]!, atmosphere = air[index]!;
      const screen = screenIndices[index]!;
      for (let channel = 0; channel < 3; channel++) {
        const a = westIndex + channel, b = eastIndex + channel;
        const upper = source[a]! + (source[b]! - source[a]!) * vx;
        const lower = source[a + stride]! + (source[b + stride]! - source[a + stride]!) * vx;
        pixels.data[screen + channel] = (upper + (lower - upper) * vy) * light + atmosphere * (.33 + .33 * channel);
      }
    }
    context.putImageData(pixels, 0, 0);
    return canvas;
  };
}
