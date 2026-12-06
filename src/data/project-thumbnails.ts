export type ProjectThumbnail = {
  src: string;
  alt: { en: string; de: string };
  kind: 'screenshot' | 'illustration' | 'generated';
};

export const projectThumbnailPrefix = '/assets/projects/';
const imageName = /^[a-z0-9][a-z0-9_-]*\.(?:webp|png|jpe?g)$/;

export function isProjectThumbnailPath(src: unknown): src is string {
  return typeof src === 'string' && src.startsWith(projectThumbnailPrefix) &&
    imageName.test(src.slice(projectThumbnailPrefix.length));
}

function isAltText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isProjectThumbnail(value: unknown): value is ProjectThumbnail {
  if (!value || typeof value !== 'object' ||
      !('src' in value) || !isProjectThumbnailPath(value.src) ||
      !('kind' in value) || !('alt' in value)) return false;

  const { kind, alt } = value;
  return (kind === 'screenshot' || kind === 'illustration' || kind === 'generated') &&
    Boolean(alt && typeof alt === 'object' &&
      'en' in alt && isAltText(alt.en) && 'de' in alt && isAltText(alt.de));
}
