import { useState, useEffect, useRef } from 'react'

/**
 * Native HTML5 video with lazy arming, viewport play/pause and reduced-motion
 * handling. No player library, no timers, no repeated play() polling.
 *
 * - the <source> is only attached once the frame is near the viewport, so a
 *   page with several clips does not pull every MB on first paint
 * - playback is driven by IntersectionObserver plus document visibility, so
 *   nothing plays off screen or in a background tab
 * - prefers-reduced-motion never autoplays; the clip is loaded paused so its
 *   first frame stands in as the poster
 * - space is always reserved by the caller through CSS aspect-ratio, so
 *   arming the source never causes layout shift
 */
export default function MediaVideo({
  src,
  poster = null,
  className = '',
  loop = true,
  playOnce = false,
  controls = false,
  captions = null,
  label = '',
}) {
  const frameRef = useRef(null)
  const videoRef = useRef(null)

  const [armed, setArmed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [finished, setFinished] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [captionIndex, setCaptionIndex] = useState(-1)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  // Arm the source once the frame is within 300px of the viewport.
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setArmed(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArmed(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Play while visible and the tab is focused; pause otherwise.
  useEffect(() => {
    const el = frameRef.current
    const video = videoRef.current
    if (!el || !video || !armed) return

    const sync = () => {
      if (reduceMotion || (playOnce && finished)) {
        video.pause()
        return
      }
      const box = el.getBoundingClientRect()
      const onScreen = box.bottom > 0 && box.top < window.innerHeight
      if (onScreen && !document.hidden) {
        const attempt = video.play()
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
      } else {
        video.pause()
      }
    }

    const io = new IntersectionObserver(sync, { threshold: 0.35 })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('resize', sync)
    sync()

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('resize', sync)
    }
  }, [armed, reduceMotion, playOnce, finished])

  // Captions are driven by the clip's own clock so they cannot drift.
  useEffect(() => {
    if (!captions || !armed) return
    const video = videoRef.current
    if (!video) return

    const onTime = () => {
      const t = video.currentTime
      let next = -1
      for (let i = 0; i < captions.length; i += 1) {
        if (t >= captions[i].time) next = i
      }
      setCaptionIndex(next)
    }

    video.addEventListener('timeupdate', onTime)
    return () => video.removeEventListener('timeupdate', onTime)
  }, [captions, armed])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      const attempt = video.play()
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
    } else {
      video.pause()
    }
  }

  const active = captionIndex >= 0 && captions ? captions[captionIndex] : null
  let captionDuration = null
  if (active && captions) {
    const next = captions[captionIndex + 1]
    const end = next ? next.time : active.time + 4
    captionDuration = Math.max(1, end - active.time)
  }

  return (
    <div ref={frameRef} className={`media-video ${className}`}>
      <video
        ref={videoRef}
        className="media-video-el"
        muted={muted}
        loop={loop && !playOnce}
        playsInline
        preload="metadata"
        poster={poster || undefined}
        aria-label={label || undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setFinished(true)
          setPlaying(false)
        }}
      >
        {armed && <source src={src} type="video/mp4" />}
      </video>

      {controls && armed && (
        <div className="media-video-controls">
          <button
            type="button"
            className="media-video-btn"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            <i className={`fa-solid ${playing ? 'fa-pause' : 'fa-play'}`}></i>
          </button>
          <button
            type="button"
            className="media-video-btn"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            aria-pressed={muted}
          >
            <i className={`fa-solid ${muted ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
          </button>
        </div>
      )}

      {captions && active && !reduceMotion && (
        <div className="media-video-captions">
          <div
            key={captionIndex}
            className="media-video-caption"
            style={{ animationDuration: `${captionDuration}s` }}
          >
            {active.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      )}

      <noscript>
        <video
          className="media-video-el"
          muted
          playsInline
          preload="metadata"
          poster={poster || undefined}
          aria-label={label || undefined}
        >
          <source src={src} type="video/mp4" />
        </video>
      </noscript>
    </div>
  )
}
