import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bike, Flower2, Sparkles } from 'lucide-react'
import InteractiveSelector from '@/components/ui/interactive-selector'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    icon: Bike,
    label: 'Same-Day Delivery',
    desc: 'Order before noon and your flowers arrive the same day, fresh and wrapped.',
  },
  {
    icon: Flower2,
    label: 'Custom Arrangements',
    desc: 'Tell us the occasion and palette — we design every bouquet by hand.',
  },
  {
    icon: Sparkles,
    label: 'Event Florals',
    desc: 'Weddings, birthdays, corporate events — we handle the full floral design.',
  },
]

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Slow playback + play when user scrolls to section
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.playbackRate = 0.55

    const tryPlay = () => {
      video.playbackRate = 0.55
      video.play().catch(() => {})
    }

    // Try immediately (works in real browsers)
    tryPlay()

    // Fallback: retry on first scroll and first user gesture
    const onScroll = () => { tryPlay(); window.removeEventListener('scroll', onScroll) }
    const onGesture = () => { tryPlay(); window.removeEventListener('pointerdown', onGesture) }
    window.addEventListener('scroll', onScroll)
    window.addEventListener('pointerdown', onGesture)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onGesture)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: sectionRef.current, start: 'top 75%' }

      gsap.from(labelRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: trigger,
      })

      gsap.from(headingRef.current, {
        opacity: 0,
        y: 70,
        duration: 1,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: trigger,
      })

      gsap.from(subRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        delay: 0.25,
        ease: 'power3.out',
        scrollTrigger: trigger,
      })

      gsap.from(buttonsRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.38,
        ease: 'power3.out',
        scrollTrigger: trigger,
      })

      if (cardsRef.current) {
        gsap.from(Array.from(cardsRef.current.children), {
          opacity: 0,
          y: 50,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 82%',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-black overflow-hidden">

      {/* ── Video banner panel (badge + heading + sub-copy + buttons) ── */}
      <div className="relative overflow-hidden" style={{ minHeight: '100vh' }}>

        {/* Background video */}
        <video
          ref={videoRef}
          src="/flowers-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Top gradient — smooth join from hero above */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent pointer-events-none z-10" />

        {/* Bottom gradient — fades into blush section below */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-rose-50 to-transparent pointer-events-none z-10" />

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center px-6 py-40 min-h-[inherit]">
          {/* Badge */}
          <div ref={labelRef} className="liquid-glass rounded px-5 py-2 mb-12">
            <span className="text-xs font-body font-medium tracking-[0.22em] uppercase text-white/70">
              Fresh daily — local blooms
            </span>
          </div>

          {/* Heading */}
          <h2
            ref={headingRef}
            className="font-heading italic text-white text-center leading-none mb-8 select-none"
            style={{
              fontSize: 'clamp(52px, 9vw, 130px)',
              letterSpacing: '-0.025em',
              lineHeight: 0.94,
              textShadow: '0 2px 40px rgba(0,0,0,0.5)',
            }}
          >
            Flowers for<br />every moment.
          </h2>

          {/* Sub-copy */}
          <p
            ref={subRef}
            className="font-body font-light text-white/80 text-center text-base md:text-lg max-w-[420px] leading-relaxed mb-14"
            style={{ textShadow: '0 1px 20px rgba(0,0,0,0.6)' }}
          >
            From a single stem to full event florals, Blossom brings beauty to
            every occasion — hand-crafted, delivered fresh.
          </p>

          {/* CTA Buttons */}
          <div ref={buttonsRef} className="flex items-center gap-4 flex-wrap justify-center">
            <button className="group relative bg-white text-black text-sm font-body font-semibold rounded px-9 py-4 overflow-hidden transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_28px_6px_rgba(255,255,255,0.22)] active:scale-[0.97]">
              <span className="relative z-10">Shop bouquets</span>
              <span className="absolute inset-0 bg-gradient-to-b from-white to-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>
            <button className="liquid-glass group text-white text-sm font-body font-medium rounded px-9 py-4 transition-all duration-200 hover:scale-[1.03] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_2px_rgba(255,255,255,0.07)] active:scale-[0.97]">
              Plan an event
            </button>
          </div>
        </div>
      </div>

      {/* ── Feature cards (blush light section) ── */}
      <div className="relative z-10 bg-rose-50 px-6 pb-24 pt-24">
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-px w-full max-w-5xl mx-auto"
          style={{ background: 'rgba(190,120,130,0.18)', borderRadius: '20px', overflow: 'hidden' }}
        >
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="bg-rose-50 px-8 py-10 flex flex-col gap-4 group hover:bg-white transition-colors duration-300"
            >
              <div
                className="w-11 h-11 flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                style={{ background: 'rgba(225,29,72,0.10)', borderRadius: '14px' }}
              >
                <Icon size={20} className="text-rose-500 transition-colors duration-200" strokeWidth={1.5} />
              </div>
              <span className="text-base font-body font-semibold text-stone-900">{label}</span>
              <span className="text-sm font-body font-normal text-stone-500 leading-relaxed">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive selector */}
      <InteractiveSelector />

      {/* Bottom divider — short, thin rose-gold line that fades at both ends */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-24"
        style={{
          background:
            'linear-gradient(to right, transparent, #c89b6a 40%, #d9a3a0 60%, transparent)',
        }}
      />
    </section>
  )
}
