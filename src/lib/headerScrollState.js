/** Preserve the nav during the complete visible story; normal hide-on-down elsewhere. */
export function headerScrollState(previous, { scrollY, heroRect, viewportHeight }) {
  const y = Math.max(0, scrollY);
  const inStory = Boolean(heroRect && heroRect.bottom > 0 && heroRect.top < viewportHeight);
  const delta = y - previous.scrollY;
  const visible = inStory || y < 24 || delta < 0
    ? true
    : delta > 0 || previous.inStory
      ? false
      : previous.visible;
  return { scrollY: y, visible, inStory, scrolled: y > 24 };
}
