import { useState, useEffect } from 'react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      className={`back-top${visible ? ' visible' : ''}`}
      onClick={scrollTop}
      aria-label="Back to top"
    >
      <i className="fa-solid fa-arrow-up"></i>
      <style jsx>{`
        .back-top {
          position: fixed; bottom: 90px; right: 24px; z-index: 999;
          width: 42px; height: 42px; border-radius: 50%;
          background: var(--navy); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; cursor: pointer; border: none;
          box-shadow: var(--shadow-sm);
          opacity: 0; pointer-events: none;
          transition: opacity var(--transition), transform 0.2s;
        }
        .back-top.visible { opacity: 1; pointer-events: auto; }
        .back-top:hover { transform: translateY(-3px); }
        @media (max-width: 540px) {
          .back-top { bottom: 72px; right: 16px; width: 36px; height: 36px; font-size: 14px; }
        }
      `}</style>
    </button>
  )
}
