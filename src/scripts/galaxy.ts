import { appearanceConfig } from '../config/appearance';
import { galaxyConfig } from '../config/galaxy';

type Star = { x: number; y: number; radius: number; opacity: number; phase: number; speed: number };
type Meteor = { x: number; y: number; vx: number; vy: number; born: number; life: number; length: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function initializeGalaxy() {
  const root = document.documentElement;
  const canvas = document.querySelector<HTMLCanvasElement>('#galaxy-sky')!;
  const toggle = document.querySelector<HTMLButtonElement>('#galaxy-toggle')!;
  const label = document.querySelector<HTMLElement>('#galaxy-label')!;
  const context = canvas.getContext('2d');
  if (!context) {
    canvas.hidden = true;
    toggle.hidden = true;
    label.hidden = true;
    return;
  }
  const ctx = context;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = appearanceConfig.galaxyEnabledByDefault;
  let frame: number | undefined;
  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  let stars: Star[] = [];
  let meteors: Meteor[] = [];
  let last = 0;
  let next = 0;
  let accent = '';
  let neutral = '';
  let light = false;

  function drawStars(time: number, animate: boolean) {
    const opacity = light ? galaxyConfig.lightOpacity : galaxyConfig.darkOpacity;
    for (const star of stars) {
      const twinkle = animate ? 0.68 + 0.32 * Math.sin(time * 0.001 * star.speed + star.phase) : 1;
      ctx.globalAlpha = star.opacity * opacity * twinkle;
      ctx.fillStyle = light || star.radius > 1.2 ? accent : neutral;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawMeteors(time: number) {
    if (time >= next) {
      const direction = Math.random() < 0.5 ? 1 : -1;
      meteors.push({
        x: rand(0.12 * width, 0.88 * width),
        y: rand(0, 0.64 * height),
        vx: direction * rand(260, 430),
        vy: rand(150, 240),
        born: time,
        life: rand(750, 1250),
        length: rand(70, 155),
      });
      next = time + rand(galaxyConfig.shootingStarDelayMin, galaxyConfig.shootingStarDelayMax);
    }

    meteors = meteors.filter((meteor) => time - meteor.born < meteor.life);
    for (const meteor of meteors) {
      const age = time - meteor.born;
      const x = meteor.x + meteor.vx * age / 1000;
      const y = meteor.y + meteor.vy * age / 1000;
      const speed = Math.hypot(meteor.vx, meteor.vy);
      const dx = meteor.vx / speed * meteor.length;
      const dy = meteor.vy / speed * meteor.length;
      const gradient = ctx.createLinearGradient(x - dx, y - dy, x, y);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(0.7, accent);
      gradient.addColorStop(1, light ? accent : neutral);
      ctx.globalAlpha = Math.sin(Math.PI * age / meteor.life) * (light ? 0.52 : 0.9);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = light ? 1.15 : 1.55;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = light ? accent : neutral;
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function draw(time: number, animate: boolean) {
    ctx.clearRect(0, 0, width, height);
    if (!enabled) return;
    drawStars(time, animate);
    if (animate) drawMeteors(time);
  }

  function resizeCanvas() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (width === innerWidth && height === innerHeight && ratio === pixelRatio) return false;

    width = innerWidth;
    height = innerHeight;
    pixelRatio = ratio;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const cap = width < 700 ? galaxyConfig.mobileMaxStars : galaxyConfig.maxStars;
    const density = Math.max(45, Math.round(width * height / 1e6 * galaxyConfig.starsPerMegapixel));
    stars = Array.from({ length: Math.min(cap, density) }, () => ({
      x: rand(0, width), y: rand(0, height), radius: rand(0.45, 1.55), opacity: rand(0.18, 0.95),
      phase: rand(0, Math.PI * 2), speed: rand(0.5, 1.45),
    }));
    meteors = [];
    return true;
  }

  function loop(time: number) {
    frame = undefined;
    if (!enabled || document.hidden || reduced.matches) return;
    if (time - last >= 32) {
      draw(time, true);
      last = time;
    }
    frame = requestAnimationFrame(loop);
  }

  function stopMotion() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    meteors = [];
    next = 0;
  }

  function updateCanvas() {
    if (!enabled || document.hidden) {
      stopMotion();
      return;
    }

    const resized = resizeCanvas();
    const now = performance.now();
    if (reduced.matches) {
      stopMotion();
      draw(now, false);
    } else if (frame === undefined) {
      last = now;
      next = now + rand(galaxyConfig.shootingStarDelayMin, galaxyConfig.shootingStarDelayMax);
      draw(now, false);
      frame = requestAnimationFrame(loop);
    } else if (resized) {
      draw(now, false);
    }
  }

  function updateControl() {
    const german = root.lang === 'de';
    label.textContent = german ? 'Hintergrund' : 'Background';
    const status = document.createElement('span');
    status.className = 'galaxy-status';
    if (!enabled) status.textContent = german ? 'Aus' : 'Off';
    else if (reduced.matches) status.textContent = german ? 'Statisch' : 'Static';
    else status.textContent = german ? 'An' : 'On';
    toggle.replaceChildren(german ? '✦ Galaxie' : '✦ Galaxy atmosphere', status);
    toggle.setAttribute('aria-pressed', String(enabled));
    canvas.hidden = !enabled;
  }

  function updateColours() {
    const styles = getComputedStyle(root);
    accent = styles.getPropertyValue('--cyan').trim();
    neutral = styles.getPropertyValue('--galaxy-neutral').trim();
    light = root.dataset.theme === 'light';
  }

  function setEnabled(value: boolean) {
    enabled = value;
    updateControl();
    updateCanvas();
  }

  toggle.addEventListener('click', () => setEnabled(!enabled));
  document.addEventListener('portfolio:reset-galaxy', () => setEnabled(appearanceConfig.galaxyEnabledByDefault));
  addEventListener('resize', updateCanvas, { passive: true });
  document.addEventListener('visibilitychange', updateCanvas);
  reduced.addEventListener('change', () => {
    updateControl();
    updateCanvas();
  });
  new MutationObserver((records) => {
    if (records.some(({ attributeName }) => attributeName === 'lang')) updateControl();
    if (records.some(({ attributeName }) => attributeName === 'data-theme' || attributeName === 'data-palette')) {
      updateColours();
      updateCanvas();
    }
  }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-palette', 'lang'] });
  updateColours();
  updateControl();
  updateCanvas();
}
