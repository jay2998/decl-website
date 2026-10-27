import { useState, useEffect } from 'react'

/*
 * Decorative background video.
 *
 * Uses native HTML5 video only - no player library, no timers, no manual
 * play() calls. The single matchMedia listener is what keeps the page usable
 * for visitors who ask for reduced motion: autoplay and looping are switched
 * off, so the browser shows the poster frame instead of animating forever.
 *
 * The element carries no controls and is aria-hidden, so all meaningful
 * information must exist as real HTML text alongside it.
 */
export default function BackgroundVideo({
  src,
  poster,
  className = '',
  objectPosition = 'center',
  ariaHidden = true,
}) {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)

    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return (
    <video
      className={className}
      style={{ objectPosition }}
      autoPlay={!reduceMotion}
      muted
      loop={!reduceMotion}
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden={ariaHidden ? 'true' : undefined}
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}