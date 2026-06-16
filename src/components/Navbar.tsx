import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const links = ['Story', 'Investing', 'Building', 'Advisory']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="px-4 sm:px-6 md:px-12 lg:px-16 pt-4 sm:pt-6">
      <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">VEX</span>

        {/* Desktop center links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-white/80 hover:text-white transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Desktop CTA + mobile hamburger */}
        <div className="flex items-center gap-3">
          <button className="hidden md:block bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
            Start a Chat
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded-lg"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <motion.span
              className="block h-[1.5px] w-5 bg-white rounded-full origin-center"
              animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
            />
            <motion.span
              className="block h-[1.5px] w-5 bg-white rounded-full"
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.18 }}
            />
            <motion.span
              className="block h-[1.5px] w-5 bg-white rounded-full origin-center"
              animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden mt-2 liquid-glass rounded-xl overflow-hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={() => setOpen(false)}
                  className="px-5 py-4 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {link}
                </a>
              ))}
              <div className="px-5 py-4">
                <button className="w-full bg-white text-black py-2.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                  Start a Chat
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
