import { useEffect, useRef, useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    name: 'Spring Roses',
    price: '$48',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1487530811015-780ae6d7e4d2?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Sunset Tulips',
    price: '$36',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1490750967868-88df5691cc03?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Garden Peonies',
    price: '$65',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Sunflower Burst',
    price: '$42',
    tag: null,
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Lavender Dream',
    price: '$38',
    tag: 'Seasonal',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'White Lily Vase',
    price: '$55',
    tag: null,
    image: 'https://images.unsplash.com/photo-1444021465936-c6ca81d39b84?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Wildflower Mix',
    price: '$44',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1562930210-d498e05c4e31?w=600&h=600&fit=crop&q=80',
  },
  {
    name: 'Red Romance',
    price: '$58',
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=600&h=600&fit=crop&q=80',
  },
]

// Duplicate for seamless infinite feel: [tail] + [items] + [head]
const CLONES_EACH = 4
const EXTENDED = [
  ...PRODUCTS.slice(-CLONES_EACH),
  ...PRODUCTS,
  ...PRODUCTS.slice(0, CLONES_EACH),
]
const START_INDEX = CLONES_EACH // first real item

export default function ProductCarousel() {
  const [index, setIndex] = useState(START_INDEX)
  const [transitioning, setTransitioning] = useState(true)
  const [hovered, setHovered] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goTo = useCallback((next: number, withTransition = true) => {
    setTransitioning(withTransition)
    setIndex(next)
  }, [])

  const next = useCallback(() => goTo(index + 1), [index, goTo])
  const prev = useCallback(() => goTo(index - 1), [index, goTo])

  // After sliding to a clone, silently jump to the real item
  useEffect(() => {
    if (index >= PRODUCTS.length + CLONES_EACH) {
      const timeout = setTimeout(() => {
        goTo(CLONES_EACH, false)
      }, 350)
      return () => clearTimeout(timeout)
    }
    if (index < CLONES_EACH) {
      const timeout = setTimeout(() => {
        goTo(PRODUCTS.length + CLONES_EACH - 1, false)
      }, 350)
      return () => clearTimeout(timeout)
    }
  }, [index, goTo])

  // Auto-advance
  useEffect(() => {
    if (hovered) return
    timerRef.current = setTimeout(next, 3500)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [index, hovered, next])

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 88%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Card width + gap — must match CSS below
  const CARD_W = 260
  const GAP = 16
  const offset = index * (CARD_W + GAP)

  return (
    <div ref={sectionRef} className="relative bg-black px-0 pb-24 pt-4">
      {/* Section header */}
      <div className="flex items-end justify-between px-6 md:px-12 lg:px-20 mb-8">
        <div>
          <p className="text-xs font-body font-medium tracking-[0.2em] uppercase text-white/35 mb-2">
            Our collection
          </p>
          <h3
            className="font-heading italic text-white leading-none"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.02em' }}
          >
            Fresh arrangements
          </h3>
        </div>

        {/* Arrow buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={prev}
            aria-label="Previous"
            className="liquid-glass w-11 h-11 rounded flex items-center justify-center text-white/70 hover:text-white transition-all duration-200 hover:scale-[1.06] active:scale-[0.95]"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="liquid-glass w-11 h-11 rounded flex items-center justify-center text-white/70 hover:text-white transition-all duration-200 hover:scale-[1.06] active:scale-[0.95]"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Carousel track */}
      <div
        className="overflow-hidden pl-6 md:pl-12 lg:pl-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          ref={wrapperRef}
          className="flex"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(-${offset}px)`,
            transition: transitioning ? 'transform 0.42s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
          }}
        >
          {EXTENDED.map((product, i) => (
            <div
              key={`${product.name}-${i}`}
              className="shrink-0 group cursor-pointer"
              style={{ width: `${CARD_W}px` }}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden mb-3"
                style={{ width: `${CARD_W}px`, height: `${CARD_W}px`, borderRadius: '16px' }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
                />

                {/* Tag badge */}
                {product.tag && (
                  <span className="absolute top-3 left-3 liquid-glass rounded px-2.5 py-1 text-[10px] font-body font-medium tracking-wider uppercase text-white/90">
                    {product.tag}
                  </span>
                )}

                {/* Hover overlay with add-to-cart */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <button className="w-full liquid-glass-strong rounded py-2.5 text-sm font-body font-medium text-white flex items-center justify-center gap-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ShoppingBag size={14} strokeWidth={1.5} />
                    Add to cart
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="px-1">
                <p className="font-body font-medium text-white text-sm leading-snug">{product.name}</p>
                <p className="font-body font-light text-white/50 text-sm mt-0.5">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-1.5 mt-8">
        {PRODUCTS.map((_, i) => {
          const realIndex = ((index - CLONES_EACH) % PRODUCTS.length + PRODUCTS.length) % PRODUCTS.length
          const active = i === realIndex
          return (
            <button
              key={i}
              onClick={() => goTo(i + CLONES_EACH)}
              aria-label={`Go to slide ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width: active ? '20px' : '6px',
                height: '6px',
                borderRadius: '9999px',
                background: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)',
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
