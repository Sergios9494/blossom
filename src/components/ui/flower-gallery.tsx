import { AIInputWithSearch } from '@/components/ui/ai-input-with-search'
import { BlurFade } from '@/components/ui/blur-fade'

const cardData = [
  {
    title: 'Spring Roses',
    imageSrc: 'https://images.unsplash.com/photo-1487530811015-780ae6d7e4d2?w=768&h=1344&fit=crop&q=80',
  },
  {
    title: 'Fresh Tulips',
    imageSrc: 'https://images.unsplash.com/photo-1490750967868-88df5691cc03?w=768&h=1344&fit=crop&q=80',
  },
  {
    title: 'Peony Bouquet',
    imageSrc: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=768&h=1344&fit=crop&q=80',
  },
  {
    title: 'Sunflower Bunch',
    imageSrc: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=768&h=1344&fit=crop&q=80',
  },
  {
    title: 'Mixed Garden',
    imageSrc: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=768&h=1344&fit=crop&q=80',
  },
]

export default function FlowerGallery() {
  const hour = new Date().getHours()
  const timeOfDay = hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening'

  return (
    <div className="w-full bg-black px-6 md:px-12 lg:px-20 pt-20 pb-32">
      {/* Header */}
      <header className="text-center mb-10">
        <BlurFade delay={0.1} inView>
          <h2
            className="font-heading italic text-white leading-none mb-3 select-none"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)', letterSpacing: '-0.025em' }}
          >
            {`Good ${timeOfDay}`}
          </h2>
        </BlurFade>
        <BlurFade delay={0.22} inView>
          <p className="font-body font-light text-white/45 text-base md:text-lg">
            What's the occasion? We'll find the perfect arrangement.
          </p>
        </BlurFade>
      </header>

      {/* Search input */}
      <BlurFade delay={0.32} inView>
        <div className="max-w-2xl mx-auto mb-16">
          <AIInputWithSearch
            placeholder="Roses for a birthday, wildflowers for a wedding..."
            onSubmit={(value) => console.log('Search:', value)}
          />
        </div>
      </BlurFade>

      {/* Product cards */}
      <section className="max-w-6xl mx-auto">
        <BlurFade delay={0.42} inView>
          <h3 className="font-body font-medium text-white/60 text-sm tracking-[0.18em] uppercase mb-7">
            Our arrangements
          </h3>
        </BlurFade>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {cardData.map((card, i) => (
            <BlurFade key={card.title} delay={0.1 * i} inView>
              <div className="relative group rounded-2xl overflow-hidden cursor-pointer">
                {/* Image */}
                <div className="w-full h-[280px] overflow-hidden rounded-2xl">
                  <img
                    src={card.imageSrc}
                    alt={card.title}
                    className="w-full h-[280px] object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Hover "View" pill */}
                <div className="absolute left-0 top-0 m-3 flex h-[28px] w-[28px] items-center justify-start gap-1 overflow-hidden rounded-full bg-black/70 transition-all duration-300 group-hover:w-[64px] backdrop-blur-sm">
                  <svg
                    className="w-[28px] h-[28px] shrink-0"
                    viewBox="0 0 28 28"
                    fill="none"
                  >
                    <circle cx="14" cy="14" r="14" fill="transparent" />
                    <polygon points="11,9 20,14 11,19" fill="rgba(255,255,255,0.85)" />
                  </svg>
                  <span className="text-white/85 text-xs font-body font-semibold whitespace-nowrap">
                    View
                  </span>
                </div>

                {/* Title */}
                <p className="text-center mt-2.5 font-body font-medium text-white/80 text-sm pb-1">
                  {card.title}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>
    </div>
  )
}
