export function scrollProgress(offset: number, maximum: number) {
  const maxScroll = Number.isFinite(maximum) ? Math.max(0, maximum) : 0;
  const position = Number.isFinite(offset) ? Math.min(maxScroll, Math.max(0, offset)) : 0;
  // Browsers can round the maximum to a different device pixel than scrollTop.
  const atBottom = maxScroll > 0 && position > 0 && maxScroll - position <= 1;
  const percent = maxScroll === 0 || atBottom ? 100 : Math.floor(position / maxScroll * 100);
  return { position, maxScroll, atBottom, percent };
}

export function activeSectionIndex(starts: readonly number[], scroll: ReturnType<typeof scrollProgress>, activationInset: number) {
  if (scroll.position === 0) return 0;
  if (scroll.atBottom) return Math.max(0, starts.length - 1);
  const probe = scroll.position + activationInset;
  return Math.max(0, starts.findLastIndex((start) => start <= probe));
}
