import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Mail, Phone, ArrowRight, Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS: { label: string; href: string }[] = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#shop' },
  { label: 'About Us', href: '#about' },
  { label: 'Weddings', href: '#weddings' },
  { label: 'Contact', href: '#contact' },
]

const SHOP_LINKS = ['Bouquets', 'Seasonal Picks', 'Gift Sets', 'Subscriptions']
const SERVICE_LINKS = ['Custom Orders', 'Wedding Florals', 'Events', 'Corporate']

const CONTACTS = [
  { Icon: MapPin, text: '128 Garden Lane, Bloomfield', href: 'https://maps.google.com/?q=128+Garden+Lane+Bloomfield' },
  { Icon: Mail, text: 'info@therosegarden.com', href: 'mailto:info@therosegarden.com' },
  { Icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
]

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 8.5h2V5.7c-.35-.05-1.54-.15-2.93-.15-2.9 0-4.88 1.77-4.88 5.02V13H6.1v3.13h2.59V24h3.2v-7.87h2.49l.4-3.13h-2.89v-1.93c0-.9.25-1.57 1.61-1.57z"
        fill="currentColor"
      />
    </svg>
  )
}

function PinterestIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.45 7.59 5.96 9.13-.08-.78-.16-1.97.03-2.82.17-.74 1.1-4.69 1.1-4.69s-.28-.56-.28-1.39c0-1.31.76-2.28 1.7-2.28.8 0 1.19.6 1.19 1.32 0 .81-.51 2.01-.78 3.13-.22.94.47 1.7 1.4 1.7 1.68 0 2.97-1.77 2.97-4.33 0-2.26-1.63-3.85-3.95-3.85-2.69 0-4.27 2.02-4.27 4.1 0 .81.31 1.69.7 2.16.08.09.09.18.06.27-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.1 6.67-6.1 3.5 0 6.22 2.49 6.22 5.83 0 3.48-2.19 6.28-5.24 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.39c-.23.87-.84 1.97-1.25 2.64.94.29 1.93.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"
        fill="currentColor"
      />
    </svg>
  )
}

const SOCIALS = [
  { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
  { Icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
  { Icon: PinterestIcon, label: 'Pinterest', href: 'https://pinterest.com' },
]

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(Array.from(contentRef.current.children), {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 85%' },
        })
      }
    }, footerRef)

    // The footer's large background image finalizes its height after the
    // ScrollTrigger positions are first measured. Recalculate once the image
    // (and window load) settle so the reveal trigger can never get stuck.
    const refresh = () => ScrollTrigger.refresh()
    const img = new Image()
    img.onload = refresh
    img.src = '/footer-roses-clean.jpg'
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 600)

    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t)
      ctx.revert()
    }
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage: "url('/footer-roses-clean.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Top blend — fades from the rose-50 section above into the banner */}
      <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-rose-50 to-transparent pointer-events-none z-10" />

      {/* Legibility scrim — darkens toward the bottom where content sits */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(60,28,38,0.05) 0%, rgba(52,24,32,0.28) 34%, rgba(40,18,26,0.74) 66%, rgba(30,13,20,0.90) 100%)',
        }}
      />

      <div
        ref={contentRef}
        className="relative z-20 px-6 md:px-12 lg:px-20 pt-[28vh] md:pt-[34vh] pb-12"
        style={{ textShadow: '0 1px 16px rgba(40,12,20,0.5)' }}
      >
        {/* Brand + newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-14">
          <div className="text-center lg:text-left">
            <h2
              className="font-heading italic text-white leading-none mb-2 select-none"
              style={{ fontSize: 'clamp(40px, 7vw, 76px)', letterSpacing: '-0.02em' }}
            >
              Blossom
            </h2>
            <p className="font-body font-light tracking-[0.18em] uppercase text-white/80 text-xs md:text-sm">
              Exquisite Flowers &amp; Blooms
            </p>
          </div>

          {/* Newsletter */}
          <div className="w-full max-w-sm mx-auto lg:mx-0">
            <p className="text-xs font-body font-semibold tracking-[0.18em] uppercase text-white/75 mb-3 text-center lg:text-left">
              Stay in bloom
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/15 backdrop-blur-md border border-white/25 rounded text-sm font-body font-light text-white placeholder-white/55 px-4 py-2.5 outline-none focus:border-white/60 focus:bg-white/20 transition-colors duration-200 min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="bg-white text-rose-600 rounded px-4 py-2.5 flex items-center justify-center gap-1.5 text-sm font-body font-medium hover:scale-[1.04] active:scale-[0.97] transition-transform duration-200 shrink-0"
              >
                {subscribed ? <Check size={16} strokeWidth={2.4} /> : <ArrowRight size={16} strokeWidth={2} />}
              </button>
            </form>
            <p
              className="text-xs font-body font-light text-white/70 mt-2 h-4 text-center lg:text-left transition-opacity duration-300"
              aria-live="polite"
              style={{ opacity: subscribed ? 1 : 0 }}
            >
              Thanks for subscribing — fresh blooms coming your way.
            </p>
          </div>
        </div>

        {/* Link + contact grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-12">
          {/* Shop */}
          <div>
            <p className="text-xs font-body font-semibold tracking-[0.18em] uppercase text-white/70 mb-5">Shop</p>
            <ul className="space-y-3">
              {SHOP_LINKS.map((item) => (
                <li key={item}>
                  <a href="#shop" className="text-base font-body font-light text-white/85 hover:text-white transition-colors duration-150">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-body font-semibold tracking-[0.18em] uppercase text-white/70 mb-5">Services</p>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item}>
                  <a href="#weddings" className="text-base font-body font-light text-white/85 hover:text-white transition-colors duration-150">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-2">
            <p className="text-xs font-body font-semibold tracking-[0.18em] uppercase text-white/70 mb-5">Visit &amp; Contact</p>
            <ul className="space-y-4">
              {CONTACTS.map(({ Icon, text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-3 text-base font-body font-light text-white/85 hover:text-white transition-colors duration-150"
                  >
                    <span className="w-10 h-10 rounded flex items-center justify-center bg-white/15 backdrop-blur-md border border-white/20 shrink-0 group-hover:bg-white/25 transition-colors duration-200">
                      <Icon size={16} strokeWidth={1.6} className="text-white" />
                    </span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar: nav + socials */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}
        >
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-base font-body font-light text-white/80 hover:text-white transition-colors duration-150"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded flex items-center justify-center bg-white/15 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-rose-600 transition-all duration-200 hover:scale-[1.08]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <p className="text-xs font-body font-light text-white/55 tracking-wide text-center mt-8">
          © {new Date().getFullYear()} Blossom Flower Shop. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
