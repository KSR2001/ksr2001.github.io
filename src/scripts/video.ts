type Video = { type: 'youtube'; id: string } | { type: 'local'; src: string };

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
}

export function createPlayer(media: Video, title: string) {
  if (media.type === 'youtube') {
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1`;
    return frame;
  }

  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.autoplay = true;
  video.preload = 'metadata';
  video.setAttribute('aria-label', title);
  video.src = media.src;
  return video;
}

export function stopPlayers(container: HTMLElement) {
  for (const video of container.querySelectorAll('video')) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  for (const frame of container.querySelectorAll('iframe')) frame.remove();
}
