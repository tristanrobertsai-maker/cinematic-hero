import { useEffect, useRef } from 'react'

function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let animationId: number
    const FADE_DURATION = 0.5 // seconds

    const checkFade = () => {
      if (!video) return
      const currentTime = video.currentTime
      const duration = video.duration

      if (isNaN(duration) || duration === 0) {
        animationId = requestAnimationFrame(checkFade)
        return
      }

      // Fade in over first 0.5s
      if (currentTime < FADE_DURATION) {
        video.style.opacity = String(currentTime / FADE_DURATION)
      }
      // Fade out over last 0.5s
      else if (currentTime > duration - FADE_DURATION) {
        video.style.opacity = String((duration - currentTime) / FADE_DURATION)
      }
      // Full opacity in between
      else {
        video.style.opacity = '1'
      }

      animationId = requestAnimationFrame(checkFade)
    }

    const handleEnded = () => {
      if (!video) return
      video.style.opacity = '0'
      setTimeout(() => {
        video.currentTime = 0
        video.play().catch(() => {})
      }, 100)
    }

    const handleCanPlay = () => {
      video.play().catch(() => {})
      animationId = requestAnimationFrame(checkFade)
    }

    video.addEventListener('ended', handleEnded)
    video.addEventListener('canplay', handleCanPlay, { once: true })

    // Initial play attempt
    video.play().catch(() => {})
    animationId = requestAnimationFrame(checkFade)

    return () => {
      cancelAnimationFrame(animationId)
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('canplay', handleCanPlay)
    }
  }, [])

  return (
    <div
      className="absolute z-0"
      style={{
        top: '300px',
        inset: 'auto 0 0 0',
      }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        style={{ opacity: 0 }}
        muted
        playsInline
        preload="auto"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          type="video/mp4"
        />
      </video>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    </div>
  )
}

function Navbar() {
  const menuItems = [
    { label: 'Home', active: true },
    { label: 'Studio', active: false },
    { label: 'About', active: false },
    { label: 'Journal', active: false },
    { label: 'Reach Us', active: false },
  ]

  return (
    <nav className="relative z-10 max-w-7xl mx-auto px-8 py-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-display text-3xl tracking-tight" style={{ color: '#000000' }}>
          Aethera<sup className="text-sm">®</sup>
        </a>

        {/* Menu Items */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="text-sm font-body transition-colors hover:opacity-70"
              style={{ color: item.active ? '#000000' : '#6F6F6F' }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <button
          className="rounded-full px-6 py-2.5 text-sm font-body font-medium transition-transform hover:scale-[1.03]"
          style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
        >
          Begin Journey
        </button>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section
      className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
      style={{ paddingTop: 'calc(8rem - 75px)' }}
    >
      {/* Headline */}
      <h1
        className="font-display font-normal max-w-7xl animate-fade-rise"
        style={{
          fontSize: 'clamp(3rem, 8vw, 6rem)',
          lineHeight: 0.95,
          letterSpacing: '-2.46px',
          color: '#000000',
        }}
      >
        Beyond{' '}
        <span style={{ color: '#6F6F6F' }}>silence,</span>{' '}
        we build{' '}
        <span style={{ color: '#6F6F6F' }}>the eternal.</span>
      </h1>

      {/* Description */}
      <p
        className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay"
        style={{ color: '#6F6F6F' }}
      >
        Building platforms for brilliant minds, fearless makers, and thoughtful souls.
        Through the noise, we craft digital havens for deep work and pure flows.
      </p>

      {/* Hero CTA */}
      <button
        className="rounded-full px-14 py-5 text-base font-body font-medium mt-12 transition-transform hover:scale-[1.03] animate-fade-rise-delay-2"
        style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
      >
        Begin Journey
      </button>
    </section>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <VideoBackground />
      <Navbar />
      <HeroSection />
    </div>
  )
}
