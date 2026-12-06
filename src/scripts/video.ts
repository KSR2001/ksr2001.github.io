type DriveVideo = { type: 'google-drive'; fileId: string };
export type Video = DriveVideo | { type: 'youtube'; id: string } | { type: 'local'; src: string };

export function approvedVideo(candidate: unknown): Video | undefined {
  if (!candidate || typeof candidate !== 'object') return;

  if ('type' in candidate && candidate.type === 'youtube' && 'id' in candidate &&
      typeof candidate.id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(candidate.id)) {
    return { type: 'youtube', id: candidate.id };
  }

  if ('type' in candidate && candidate.type === 'local' && 'src' in candidate &&
      typeof candidate.src === 'string' && /^\/assets\/videos\/[A-Za-z0-9_-]+\.(mp4|webm)$/.test(candidate.src)) {
    return { type: 'local', src: candidate.src };
  }

  if ('type' in candidate && candidate.type === 'google-drive' && 'fileId' in candidate &&
      typeof candidate.fileId === 'string' && /^[A-Za-z0-9_-]{10,128}$/.test(candidate.fileId)) {
    return { type: 'google-drive', fileId: candidate.fileId };
  }
}

function createPlayer(media: Video, title: string) {
  if (media.type !== 'local') {
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allowFullscreen = true;
    if (media.type === 'google-drive') {
      frame.allow = "autoplay 'none'; fullscreen";
      frame.referrerPolicy = 'no-referrer';
      frame.src = `https://drive.google.com/file/d/${media.fileId}/preview`;
    } else {
      frame.allow = "autoplay 'none'; encrypted-media; picture-in-picture; fullscreen";
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = `https://www.youtube-nocookie.com/embed/${media.id}`;
    }
    return frame;
  }

  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.setAttribute('aria-label', title);
  video.src = media.src;
  return video;
}

export function mountVideoPlayer(container: HTMLElement, media: Video, title: string) {
  const status = container.querySelector<HTMLElement>('[data-video-error]')!;
  if (media.type !== 'local' && !navigator.onLine) {
    status.hidden = false;
    return;
  }

  const player = createPlayer(media, title);
  const events = new AbortController();
  const stop = () => {
    window.clearTimeout(timeout);
    events.abort();
    stopPlayers(container);
  };
  const fail = () => {
    stop();
    status.hidden = false;
  };
  const timeout = window.setTimeout(fail, 15000);
  player.addEventListener(media.type === 'local' ? 'loadedmetadata' : 'load', () => {
    // For an iframe, this only means the browser finished navigating.
    window.clearTimeout(timeout);
  }, { once: true, signal: events.signal });
  player.addEventListener('error', fail, { once: true, signal: events.signal });
  container.prepend(player);
  return stop;
}

function stopPlayers(container: HTMLElement) {
  for (const video of container.querySelectorAll('video')) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  for (const frame of container.querySelectorAll('iframe')) frame.remove();
}
