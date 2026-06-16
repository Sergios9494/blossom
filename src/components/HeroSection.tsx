import AnimatedHeading from './AnimatedHeading'
import FadeIn from './FadeIn'

export default function HeroSection() {
  return (
    <div className="flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 lg:px-16 pb-10 sm:pb-12 lg:pb-16">
      <div className="lg:grid lg:grid-cols-2 lg:items-end">
        {/* Left column */}
        <div>
          <AnimatedHeading
            text={"Shaping tomorrow\nwith vision and action."}
            className="text-[2.1rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-white mb-3 sm:mb-4"
            style={{ letterSpacing: '-0.04em' }}
            initialDelay={200}
            charDelay={30}
          />

          <FadeIn delay={800} duration={1000}>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-5 max-w-md">
              We back visionaries and craft ventures that define what comes next.
            </p>
          </FadeIn>

          <FadeIn delay={1200} duration={1000}>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <button className="bg-white text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
                Start a Chat
              </button>
              <button className="liquid-glass border border-white/20 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black transition-all duration-200">
                Explore Now
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Right column — tag (hidden on small screens, shown md+) */}
        <FadeIn delay={1400} duration={1000} className="hidden sm:flex items-end justify-start lg:justify-end mt-6 lg:mt-0">
          <div className="liquid-glass border border-white/20 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl">
            <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-light text-white">
              Investing. Building. Advisory.
            </span>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
