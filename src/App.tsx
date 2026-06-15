import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4'

const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4'

export default function App() {
  return (
    <main className="relative w-full min-h-[115vh] overflow-x-hidden flex flex-col font-sans selection:bg-white/20 selection:text-white">
      {/* ── Fixed background video (shows through glass footer) ── */}
      <video
        src={BG_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-[0]"
      />

      {/* ── Hero (its own video, above the fixed bg) ── */}
      <div className="relative min-h-screen w-full overflow-hidden flex flex-col z-[1]">
        <video
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <HeroSection />
        </div>
      </div>

      {/* ── Mid-page sections (transparent — fixed video shows through) ── */}
      <div className="relative z-[1]">
        <ServicesSection />
        <CTASection />
      </div>

      {/* ── Footer: glass over fixed video ── */}
      <div className="relative z-[1] w-full max-w-7xl mx-auto px-4 md:px-6 pb-8">
        <Footer />
      </div>
    </main>
  )
}
