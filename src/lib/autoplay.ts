/**
 * Ref callback that reliably starts muted background videos.
 *
 * The `autoPlay` attribute and `onCanPlay`/`onLoadedData` handlers are both
 * unreliable here: attribute autoplay is silently skipped for some offscreen
 * videos, and React may attach an event handler only *after* a cached video has
 * already fired `canplay`. This plays immediately when data is buffered, and
 * otherwise waits for `canplay` — covering both timing cases.
 */
export function playWhenReady(el: HTMLVideoElement | null) {
  if (!el) return
  const play = () => {
    void el.play().catch(() => {})
  }
  // HAVE_FUTURE_DATA (3) or more means it can start now.
  if (el.readyState >= 3) play()
  else el.addEventListener('canplay', play, { once: true })
}
