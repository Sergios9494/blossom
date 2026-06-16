import { motion } from 'motion/react'

const invest = ['Portfolio Companies', 'Investment Thesis', 'Deal Flow', 'Market Intelligence', 'Research Reports']
const services = ['Venture Capital', 'Growth Advisory', 'M&A Support', 'Due Diligence']
const legal = ['Privacy Policy', 'Terms of Service', 'Risk Disclosure', 'Regulatory Info']

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
      className="liquid-glass-footer w-full rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-white/85 mt-8 sm:mt-16 md:mt-32 lg:mt-64"
    >
      {/* ── Top grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-8 md:mb-10">

        {/* Brand — col-span-5 */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 256 256"
              fill="currentColor"
              className="text-white shrink-0"
            >
              <path d="M 4.688 136 C 68.373 136 120 187.627 120 251.312 C 120 252.883 119.967 254.445 119.905 256 L 0 256 L 0 136.096 C 1.555 136.034 3.117 136 4.688 136 Z M 251.312 136 C 252.883 136 254.445 136.034 256 136.096 L 256 256 L 136.095 256 C 136.032 254.438 136.001 252.875 136 251.312 C 136 187.627 187.627 136 251.312 136 Z M 119.905 0 C 119.967 1.555 120 3.117 120 4.688 C 120 68.373 68.373 120 4.687 120 C 3.117 120 1.555 119.967 0 119.905 L 0 0 Z M 256 119.905 C 254.445 119.967 252.883 120 251.312 120 C 187.627 120 136 68.373 136 4.687 C 136 3.117 136.033 1.555 136.095 0 L 256 0 Z" />
            </svg>
            <span className="text-2xl font-semibold text-white tracking-wide">VEX</span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm text-white/80">
            VEX backs visionaries and deploys capital where it matters — investing, building, and advising the companies that define tomorrow's markets.
          </p>
        </div>

        {/* Links — col-span-7 */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">

          {/* Investing */}
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white font-semibold mb-4 sm:mb-5">Investing</p>
            <ul className="space-y-2.5 sm:space-y-3">
              {invest.map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white font-semibold mb-4 sm:mb-5">Services</p>
            <ul className="space-y-2.5 sm:space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white font-semibold mb-4 sm:mb-5">Legal</p>
            <ul className="space-y-2.5 sm:space-y-3">
              {legal.map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors duration-150">{item}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="pt-5 sm:pt-6 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
        <p className="text-xs uppercase tracking-widest text-white/65">
          © {new Date().getFullYear()} VEX Capital. All rights reserved.
        </p>
        <p className="text-xs uppercase tracking-widest text-white/65 sm:max-w-xs sm:text-right">
          Past performance is not indicative of future results. Not financial advice.
        </p>
      </div>
    </motion.footer>
  )
}
