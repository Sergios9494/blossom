import { motion } from 'motion/react'

export default function ServicesSection() {
  return (
    <section className="px-4 md:px-6 py-14 md:py-28 lg:py-44 max-w-7xl mx-auto w-full">

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-10 md:mb-16"
      >
        <span className="liquid-glass-footer border border-white/40 text-white/90 text-xs font-semibold tracking-widest uppercase px-5 py-2.5 rounded-full inline-block">
          What We Do
        </span>
      </motion.div>

      {/* Asymmetric bento — stacks to 1 col on mobile, 5-col on lg */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">

        {/* ── Featured: Investing ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="lg:col-span-3 liquid-glass-footer border border-white/15 rounded-2xl p-7 sm:p-10 lg:p-12 flex flex-col justify-between hover:border-white/30 transition-colors duration-300"
        >
          <div>
            <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-6 md:mb-8">
              Investing
            </p>
            <h3
              className="text-white text-2xl sm:text-3xl lg:text-4xl font-normal mb-4 sm:mb-5 leading-snug max-w-lg"
              style={{ letterSpacing: '-0.03em' }}
            >
              Capital that moves at the speed of vision.
            </h3>
            <p className="text-white/70 text-sm lg:text-base leading-relaxed max-w-md">
              We identify and back exceptional founders building companies that redefine industries.
              Early conviction, long-term partnership.
            </p>
          </div>

          <div className="mt-10 md:mt-20 pt-5 md:pt-6 border-t border-white/15 flex items-end justify-between">
            <div>
              <p className="text-white text-4xl sm:text-5xl lg:text-6xl font-light" style={{ letterSpacing: '-0.04em' }}>
                40+
              </p>
              <p className="text-white/55 text-xs uppercase tracking-widest mt-2">
                Portfolio companies
              </p>
            </div>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 flex items-center justify-center mb-1">
              <div className="w-2 h-2 rounded-full bg-white/50" />
            </div>
          </div>
        </motion.div>

        {/* ── Right column: Building + Advisory stacked ── */}
        <div className="lg:col-span-2 flex flex-col gap-4">

          {/* Building */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="flex-1 liquid-glass-footer border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-white/30 transition-colors duration-300"
          >
            <div>
              <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-5 md:mb-6">
                Building
              </p>
              <h3
                className="text-white text-lg sm:text-xl lg:text-2xl font-normal mb-3 leading-snug"
                style={{ letterSpacing: '-0.025em' }}
              >
                We don't just fund — we build alongside you.
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">
                From zero to one, we co-create ventures. Strategy, product, talent — all under one roof.
              </p>
            </div>
            <div className="mt-8 md:mt-10 pt-4 sm:pt-5 border-t border-white/15">
              <p className="text-white text-2xl sm:text-3xl lg:text-4xl font-light" style={{ letterSpacing: '-0.03em' }}>
                12
              </p>
              <p className="text-white/55 text-xs uppercase tracking-widest mt-1">
                Ventures co-founded
              </p>
            </div>
          </motion.div>

          {/* Advisory */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.24, ease: 'easeOut' }}
            className="flex-1 liquid-glass-footer border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-white/30 transition-colors duration-300"
          >
            <div>
              <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-5 md:mb-6">
                Advisory
              </p>
              <h3
                className="text-white text-lg sm:text-xl lg:text-2xl font-normal mb-3 leading-snug"
                style={{ letterSpacing: '-0.025em' }}
              >
                Clarity at every inflection point.
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">
                We guide businesses through critical decisions — M&A, market entry, growth strategy,
                and everything in between.
              </p>
            </div>
            <div className="mt-8 md:mt-10 pt-4 sm:pt-5 border-t border-white/15">
              <p className="text-white text-2xl sm:text-3xl lg:text-4xl font-light" style={{ letterSpacing: '-0.03em' }}>
                $2B+
              </p>
              <p className="text-white/55 text-xs uppercase tracking-widest mt-1">
                Value advised
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
