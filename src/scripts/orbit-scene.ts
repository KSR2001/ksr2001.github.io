import { earthSurface, earthTexture } from './earth-surface';
import { spacecraft } from './spacecraft';

const stageWidth = 500;
const stageHeight = 450;
const earthRadius = 131;
const camera = 730;
const tau = 2 * Math.PI;
const earthPeriod = 90_000;
const orbitPeriod = 24_000;
const frameInterval = 1000 / 30;

function orbit(radius: number, heading: number, opening: number) {
  const horizontal = Math.cos(heading);
  const vertical = Math.sin(heading);
  const depth = Math.sqrt(1 - opening * opening);
  function point(phase: number) {
    const major = radius * Math.cos(phase);
    const minor = radius * Math.sin(phase);
    return {
      x: major * horizontal - minor * opening * vertical,
      y: major * vertical + minor * opening * horizontal,
      z: minor * depth,
    };
  }
  function arc(start: number) {
    const path = new Path2D();
    for (let i = 0; i <= 80; i++) {
      const { x, y, z } = point(start + i * Math.PI / 80);
      const scale = camera / (camera - z);
      if (i === 0) path.moveTo(x * scale, y * scale);
      else path.lineTo(x * scale, y * scale);
    }
    return path;
  }
  return { point, front: arc(0), rear: arc(Math.PI) };
}

function mount(scene: HTMLElement, canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, signal: AbortSignal) {
  const primary = orbit(185, -.47, .31);
  const secondary = orbit(180, 1.0, .47);
  const drawSatellite = spacecraft(context, camera);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let surface: ReturnType<typeof earthSurface> | undefined;
  let texture: ImageData | undefined;
  let textureRequested = false;
  let frame: number | undefined;
  let previous: number | undefined;
  let elapsed = 0;
  let size = 0;
  let visible = false;
  let primaryColour = '';
  let secondaryColour = '';
  let frontOpacity = .48;

  const atmosphere = context.createRadialGradient(0, 0, earthRadius - 1, 0, 0, earthRadius + 17);
  atmosphere.addColorStop(0, 'rgba(107, 166, 242, .21)');
  atmosphere.addColorStop(.21, 'rgba(75, 141, 223, .08)');
  atmosphere.addColorStop(1, 'rgba(48, 113, 192, 0)');

  function draw() {
    if (!surface) return;
    const time = reduced.matches ? 0 : elapsed;
    const phase = .66 + (time / orbitPeriod % 1) * tau;
    const satellite = primary.point(phase);
    const scale = canvas.width / stageWidth;
    context.setTransform(scale, 0, 0, canvas.height / stageHeight, canvas.width / 2, canvas.height / 2);
    context.clearRect(-250, -225, stageWidth, stageHeight);
    context.fillStyle = atmosphere;
    context.fillRect(-155, -155, 310, 310);
    context.setLineDash([2.5, 5.5]);
    context.lineWidth = .85;
    context.strokeStyle = secondaryColour;
    context.globalAlpha = frontOpacity * .4;
    context.stroke(secondary.rear);
    context.strokeStyle = primaryColour;
    context.globalAlpha = frontOpacity * .57;
    context.stroke(primary.rear);
    context.setLineDash([]);
    context.globalAlpha = 1;

    if (satellite.z < 0) drawSatellite(satellite.x, satellite.y, satellite.z, phase);
    context.drawImage(surface(time / earthPeriod), -earthRadius, -earthRadius, earthRadius * 2, earthRadius * 2);

    context.globalAlpha = frontOpacity * .64;
    context.strokeStyle = secondaryColour;
    context.stroke(secondary.front);
    context.globalAlpha = frontOpacity;
    context.strokeStyle = primaryColour;
    context.lineWidth = 1.06;
    context.stroke(primary.front);
    context.globalAlpha = 1;
    if (satellite.z >= 0) drawSatellite(satellite.x, satellite.y, satellite.z, phase);
    if (!scene.hasAttribute('data-ready')) scene.dataset.ready = '';
  }

  function tick(now: number) {
    frame = undefined;
    if (!visible || document.hidden || reduced.matches || signal.aborted) return;
    if (previous === undefined || now - previous >= frameInterval - 1) {
      if (previous !== undefined) elapsed += Math.min(100, now - previous);
      previous = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = previous = undefined;
    if (!visible || document.hidden || signal.aborted) return;
    if (!textureRequested) {
      textureRequested = true;
      void earthTexture().then((data) => {
        if (signal.aborted) return;
        texture = data;
        resize();
      }).catch(() => {
        // Keep the locally rendered poster when the texture cannot be decoded.
      });
    }
    if (!surface) return;
    draw();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (!visible || !texture) return;
    const cssWidth = scene.getBoundingClientRect().width;
    if (!cssWidth) return;
    const width = Math.min(800, Math.round(cssWidth * Math.min(window.devicePixelRatio || 1, 1.65)));
    const nextSize = Math.min(352, Math.max(128, Math.round(width * 2 * earthRadius / stageWidth)));
    if (nextSize !== size) {
      size = nextSize;
      surface = earthSurface(texture, size);
    }
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(width * stageHeight / stageWidth);
    }
    sync();
  }

  function colours() {
    const style = getComputedStyle(scene);
    primaryColour = style.getPropertyValue('--cyan').trim();
    secondaryColour = style.getPropertyValue('--green').trim();
    frontOpacity = document.documentElement.dataset.theme === 'light' ? .61 : .47;
    sync();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible && texture) resize();
    else sync();
  });
  const dimensions = new ResizeObserver(resize);
  const appearance = new MutationObserver(colours);
  appearance.observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette', 'data-theme'] });
  reduced.addEventListener('change', sync, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  dimensions.observe(scene);
  intersection.observe(scene);
  colours();

  signal.addEventListener('abort', () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    intersection.disconnect();
    dimensions.disconnect();
    appearance.disconnect();
    canvas.width = canvas.height = 0;
  }, { once: true });
}

class OrbitScene extends HTMLElement {
  #lifecycle?: AbortController;

  connectedCallback() {
    const canvas = this.querySelector('canvas');
    const context = canvas?.getContext('2d');
    if (!canvas || !context || this.#lifecycle) return;
    this.#lifecycle = new AbortController();
    mount(this, canvas, context, this.#lifecycle.signal);
  }

  disconnectedCallback() {
    this.#lifecycle?.abort();
    this.#lifecycle = undefined;
    delete this.dataset.ready;
  }
}

customElements.define('orbit-scene', OrbitScene);
