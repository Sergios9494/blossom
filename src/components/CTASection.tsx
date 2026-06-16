import { motion } from 'motion/react'

export default function CTASection() {
  return (
    <section className="px-4 md:px-6 py-8 sm:py-12 lg:py-20 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="liquid-glass-footer border border-white/10 rounded-2xl sm:rounded-3xl px-6 sm:px-10 md:px-16 lg:px-20 py-12 sm:py-16 lg:py-24 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 sm:gap-12"
      >
        {/* Left */}
        <div className="max-w-2xl">
          <span className="liquid-glass-footer border border-white/20 text-white/60 text-[10px] font-medium tracking-widest uppercase px-4 py-2 rounded-full inline-block mb-6 sm:mb-8">
            Let's Talk
          </span>
          <h2
            className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight"
            style={{ letterSpacing: '-0.04em' }}
          >
            Ready to shape<br />tomorrow?
          </h2>
          <p className="text-white/55 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 max-w-lg leading-relaxed">
            Whether you're building something new, scaling fast, or navigating a pivotal moment — we want to hear from you.
          </p>
        </div>

        {/* Right — buttons */}
        <div className="flex flex-row sm:flex-row lg:flex-col gap-3 sm:gap-4 lg:items-end shrink-0 flex-wrap">
          <button className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-sm hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap">
            Start a Chat
          </button>
          <button className="liquid-glass-footer border border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-sm hover:bg-white/10 transition-all duration-200 whitespace-nowrap">
            Explore Portfolio
          </button>
        </div>
      </motion.div>
    </section>
  )
}
