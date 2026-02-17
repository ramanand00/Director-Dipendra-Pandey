// src/components/HeroSection.jsx
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const videoRef = useRef(null)

  const directorImage =
    "https://www.artistofnepal.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fartist-of-nepal%2Fimage%2Fupload%2Fv1702025456%2Fdevendra_panday_hn82fx.jpg&w=1920&q=75"

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* ================= Background Video ================= */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source
            src="https://player.vimeo.com/external/370331369.sd.mp4?s=1f9a9c8f0a5f5c5f5c5f5c5f5c5f5c5f&profile_id=139"
            type="video/mp4"
          />
        </video>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-bg-dark/30" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* ================= Floating Particles ================= */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-teal/30 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 12}s`,
            }}
          />
        ))}
      </div>

      {/* ================= Content ================= */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ---------- LEFT CONTENT ---------- */}
          <div className="text-white space-y-6 animate-slide-in-left order-2 lg:order-1">
            <span className="inline-block bg-accent-teal/20 text-accent-teal px-4 py-2 rounded-full text-sm font-semibold backdrop-blur">
              ✦ 20+ Years of Cinematic Excellence
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              <span className="text-accent-teal">Devendra</span>
              <br />
              <span className="text-soft-highlight">Panday</span>
            </h1>

            <p className="text-xl md:text-2xl text-text-secondary font-light">
              Music Video & Film Director
            </p>

            <p className="text-base md:text-lg text-text-secondary max-w-xl">
              Crafting visual narratives that transcend boundaries —
              over 350 music videos, feature films, and stories that live beyond the screen.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/videos"
                className="relative px-8 py-4 bg-accent-teal text-bg-dark font-semibold rounded-xl overflow-hidden transition hover:scale-105"
              >
                🎬 Watch Reel
              </Link>

              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-accent-teal text-accent-teal rounded-xl hover:bg-accent-teal/10 transition hover:scale-105"
              >
                Collaborate
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { value: '350+', label: 'Music Videos' },
                { value: '25+', label: 'Awards' },
                { value: '20+', label: 'Years' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-accent-teal">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-secondary mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- RIGHT IMAGE (PERFECTED) ---------- */}
          <div className="relative order-1 lg:order-2 animate-slide-in-right">
            <div className="relative max-w-md mx-auto">

              {/* Glass background */}
              <div className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"></div>

              {/* Image wrapper */}
              <div className="relative rounded-2xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.8)]">

                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-bg-dark/60">
                    <div className="w-12 h-12 border-4 border-accent-teal border-t-transparent rounded-full animate-spin" />
                  </div>
                )}

                <img
                  src={directorImage}
                  alt="Devendra Panday on set"
                  onLoad={() => setImageLoaded(true)}
                  className={`w-full h-auto transition duration-1000 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Image vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30"></div>
              </div>

              {/* Accent glow */}
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-accent-teal/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-soft-highlight/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent-teal rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent-teal rounded-full mt-2 animate-scroll"></div>
        </div>
      </div> */}
    </section>
  )
}

export default HeroSection
