import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import CTASection from './components/CTASection'
import FooterSection from './components/Footer'

const NAV_LINKS = ['Shop', 'Bouquets', 'Events', 'About', 'Blog']
const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_080827_a9e5ad52-b6ee-4e79-b393-d936f179cfd7.mp4'

function LogoMark() {
  return (
    <svg width="44" height="26" viewBox="0 0 44 26" fill="none" aria-label="MicroVisuals logo">
      <rect x="0" y="3" width="14" height="20" rx="3" fill="white" />
      <rect x="16" y="3" width="12" height="20" rx="3" fill="white" />
      <rect x="30" y="3" width="14" height="20" rx="3" fill="white" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <path d="M18 6 6 18M6 6l12 12" />
      ) : (
        <>
          <path d="M3 6h18" />
          <path d="M3 12h18" />
          <path d="M3 18h18" />
        </>
      )}
    </svg>
  )
}

export default function App() {
  const [mounted, setMounted] = useState(false)
  const [framesReady, setFramesReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const videoBgRef = useRef<HTMLDivElement>(null)
  const displayCanvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLCanvasElement[]>([])

  // ── Mount fade-in ──────────────────────────────────────────────────────────
  useEffect(() => {
    setMounted(true)
  }, [])

  // ── Effect 1: Frame capture (boomerang setup) ─────────────────────────────
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let capturing = true
    let lastTime = -1
    const MAX_WIDTH = 960
    const frames: HTMLCanvasElement[] = []
    let rafId = 0

    const captureFrame = () => {
      if (!capturing) return
      if (video.readyState < 2) return
      if (video.currentTime === lastTime) return
      lastTime = video.currentTime

      const scale = Math.min(1, MAX_WIDTH / video.videoWidth)
      const w = Math.round(video.videoWidth * scale)
      const h = Math.round(video.videoHeight * scale)
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(video, 0, 0, w, h)
      frames.push(canvas)
    }

    const hasVFC = 'requestVideoFrameCallback' in HTMLVideoElement.prototype

    const onLoaded = () => {
      video.play().catch(() => {})

      if (hasVFC) {
        const tick = () => {
          captureFrame()
          if (capturing) {
            ;(video as any).requestVideoFrameCallback(tick)
          }
        }
        ;(video as any).requestVideoFrameCallback(tick)
      } else {
        const loop = () => {
          captureFrame()
          if (capturing) {
            rafId = requestAnimationFrame(loop)
          }
        }
        rafId = requestAnimationFrame(loop)
      }
    }

    const onEnded = () => {
      capturing = false
      framesRef.current = frames
      setFramesReady(true)
    }

    video.addEventListener('loadedmetadata', onLoaded)
    video.addEventListener('ended', onEnded)

    if (video.readyState >= 1) onLoaded()

    return () => {
      capturing = false
      cancelAnimationFrame(rafId)
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  // ── Effect 2: Boomerang render ────────────────────────────────────────────
  useEffect(() => {
    if (!framesReady) return
    const frames = framesRef.current
    if (!frames.length) return

    const canvas = displayCanvasRef.current
    if (!canvas) return

    canvas.width = frames[0].width
    canvas.height = frames[0].height
    const ctx = canvas.getContext('2d')!

    let index = 0
    let direction = 1
    let last = performance.now()
    const interval = 1000 / 30
    let rafId = 0

    const render = (now: number) => {
      rafId = requestAnimationFrame(render)
      if (now - last >= interval) {
        last = now
        ctx.drawImage(frames[index], 0, 0)
        index += direction
        if (index >= frames.length - 1) {
          index = frames.length - 1
          direction = -1
        } else if (index <= 0) {
          index = 0
          direction = 1
        }
      }
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [framesReady])

  // ── Effect 3: Parallax mouse tracking ────────────────────────────────────
  useEffect(() => {
    const strength = 20
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      targetX = ((e.clientX - cx) / cx) * strength
      targetY = ((e.clientY - cy) / cy) * strength
    }

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      currentX += (targetX - currentX) * 0.06
      currentY += (targetY - currentY) * 0.06
      if (videoBgRef.current) {
        gsap.set(videoBgRef.current, { x: currentX, y: currentY })
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white font-body overflow-x-hidden">

      {/* ── 1. Video background layer ── */}
      <div
        ref={videoBgRef}
        className="fixed top-0 left-0 w-full h-full z-0 scale-[1.08] origin-center"
      >
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          className="w-full h-full object-cover"
          style={{ display: framesReady ? 'none' : 'block' }}
        />
        <canvas
          ref={displayCanvasRef}
          className="w-full h-full object-cover"
          style={{ display: framesReady ? 'block' : 'none' }}
        />
      </div>

      {/* ── 2. Hero title ── */}
      <div
        className={`fixed left-0 right-0 z-20 w-full px-4 transition-all duration-1000 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
        style={{ top: '126px' }}
      >
        <h1 className="hero-title select-none">Blossom</h1>
      </div>

      {/* ── 3. Nav ── */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-2rem)] md:w-auto max-w-[640px]">
        <div className="liquid-glass flex items-center justify-between md:justify-start gap-4 md:gap-6 rounded px-4 py-2.5" style={{ background: 'rgba(14, 12, 16, 0.45)' }}>
          <LogoMark />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5 whitespace-nowrap">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-body font-normal text-rose-50 hover:text-white transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3 ml-4 whitespace-nowrap">
            <a
              href="#"
              className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200"
            >
              Sign in
            </a>
            <button className="liquid-glass-strong text-sm font-body font-medium text-white rounded px-4 py-1.5 transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_0_16px_2px_rgba(255,255,255,0.12)] active:scale-[0.97]">
              Try it free
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex items-center justify-center text-rose-50 -mr-1"
            style={{ width: '44px', height: '44px' }}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden liquid-glass rounded mt-2 px-3 py-2 flex flex-col" style={{ background: 'rgba(14, 12, 16, 0.85)' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-body font-normal text-rose-50 hover:text-white transition-colors duration-200 px-3 flex items-center"
                style={{ minHeight: '44px' }}
              >
                {link}
              </a>
            ))}
            <div className="border-t border-white/15 mt-1 pt-2 flex flex-col gap-2 px-1 pb-1">
              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200 px-3 flex items-center"
                style={{ minHeight: '44px' }}
              >
                Sign in
              </a>
              <button
                onClick={() => setMenuOpen(false)}
                className="liquid-glass-strong text-sm font-body font-medium text-white rounded px-4 py-3 transition-all duration-200 active:scale-[0.97]"
              >
                Try it free
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── 4. Bottom row ── */}
      <div
        className={`fixed bottom-8 md:bottom-12 left-0 right-0 px-6 md:px-10 flex items-end justify-center md:justify-between z-20 transition-all duration-1000 delay-300 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Left caption — liquid glass pill (desktop only) */}
        <div className="hidden md:block liquid-glass-strong rounded px-4 py-3 max-w-[220px]">
          <p className="text-sm font-body font-normal text-white leading-relaxed">
            Every arrangement is hand-crafted with seasonal blooms, cut fresh the morning of delivery.
          </p>
        </div>

        {/* Center CTAs */}
        <div className="static md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 flex items-center gap-3">
          <button className="group relative bg-white text-black text-sm font-body font-medium rounded px-6 py-3 overflow-hidden active:scale-[0.97] transition-all duration-200 shadow-[0_0_0_0_rgba(255,255,255,0)] hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.25)] hover:scale-[1.03]">
            <span className="relative z-10">Order now</span>
            <span className="absolute inset-0 bg-gradient-to-b from-white to-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </button>
          <button className="liquid-glass group text-white text-sm font-body font-medium rounded px-6 py-3 active:scale-[0.97] transition-all duration-200 hover:scale-[1.03] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_2px_rgba(255,255,255,0.07)]">
            Browse bouquets
          </button>
        </div>

        {/* Right caption — liquid glass pill (desktop only) */}
        <div className="hidden md:block liquid-glass-strong rounded px-4 py-3 max-w-[220px]">
          <p className="text-sm font-body font-normal text-white leading-relaxed text-right">
            Same-day delivery available. Tell us the occasion and we'll handle the rest.
          </p>
        </div>
      </div>

      {/* ── 5. Scrollable page (CTA + Footer) ── */}
      <div className="relative">
        {/* Hero viewport spacer */}
        <div className="min-h-screen" />

        {/* z-30 covers the fixed hero title (z-20) and bottom row (z-20) */}
        <div className="relative z-30">
          <CTASection />
          <FooterSection />
        </div>
      </div>
    </div>
  )
}
