import React, { useEffect, useState } from 'react'
import heroImage from '../assets/hero image.png'

const HeroSectionFixed: React.FC = () => {
  const [atbottom, setAtBottom] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      setAtBottom(scrollBottom >= docHeight - 8)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-purple-100/60 transition-all duration-500"
    //   style={{
    //     width: atBottom ? '70%' : '100%',
    //     marginLeft: atBottom ? '15%' : '0',
    //     marginRight: atBottom ? '15%' : '0',
    //     borderRadius: atBottom ? '1rem' : '0',
    //   }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-12 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 text-center">
        <h1 className="mx-auto max-w-6xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight text-slate-900">
          <span className="inline">Transform Your</span>
          <span className="relative inline-flex -space-x-2 sm:-space-x-3 align-middle mx-1 sm:mx-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-400 via-purple-300 to-indigo-300 text-white text-xs ring-1 sm:ring-2 ring-white shadow-[0_4px_18px_rgba(109,40,217,0.35)]"
              >
                {['🩺', '💊', '🧪', '🩹', '🧬'][i]}
              </span>
            ))}
          </span>
          <span className="inline">Hospital </span>
          <br className="hidden sm:block" />
          <span className="inline">Operations with </span>
          <span className="bg-clip-text text-transparent bg-[linear-gradient(135deg,#7c3aed_0%,#6d28d9_50%,#4f46e5_100%)]">Smart Management</span>
        </h1>

        <p className="mx-auto mt-3 sm:mt-4 max-w-3xl text-sm sm:text-base md:text-lg text-slate-600 px-4">
          Streamline workflows, empower staff, and elevate patient experiences with intelligent tools.
        </p>

        <div className="relative mx-auto mt-8 sm:mt-12 w-full max-w-6xl rounded-xl sm:rounded-2xl border border-purple-200/50 bg-white/70 p-3 sm:p-6 shadow-[0_8px_32px_rgba(109,40,217,0.12)] backdrop-blur-md">
          <div className="relative grid h-[300px] sm:h-[400px] md:h-[480px] lg:h-[520px] place-items-center overflow-hidden rounded-xl bg-gradient-to-b from-purple-50 to-violet-100/60">
            <svg className="pointer-events-none absolute inset-0 mx-auto h-full w-full" viewBox="0 0 800 400" fill="none">
              <path d="M120 320c80-160 480-160 560 0" stroke="url(#g)" strokeWidth="4" strokeDasharray="8 12" />
              <defs>
                <linearGradient id="g" x1="120" y1="320" x2="680" y2="320" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a78bfa" />
                  <stop offset="1" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
            </svg>

            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="mx-auto mt-2 sm:mt-3 inline-flex rounded-full bg-purple-600/10 px-2 sm:px-3 py-1 text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-purple-700 ring-1 ring-purple-600/20">
                Hospital
              </div>
              <img
                src={heroImage}
                alt="Doctor with patient illustration"
                className="max-h-[85%] sm:max-h-[90%] md:max-h-[92%] w-auto object-contain drop-shadow-[0_24px_48px_rgba(124,58,237,0.25)]"
              />
            </div>

            {[
              { x: '18%', y: '26%', icon: '🩺' },
              { x: '35%', y: '18%', icon: '🧬' },
              { x: '52%', y: '16%', icon: '➕' },
              { x: '69%', y: '24%', icon: '💉' },
              { x: '76%', y: '46%', icon: '🏥' },
              { x: '24%', y: '52%', icon: '💊' },
              { x: '12%', y: '44%', icon: '🧪' },
            ].map((b, i) => (
              <div
                key={i}
                className="absolute hidden sm:grid h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 place-items-center rounded-xl sm:rounded-2xl bg-white/80 text-lg sm:text-xl md:text-2xl shadow-[0_10px_30px_rgba(124,58,237,0.25)] ring-1 ring-purple-400/40 backdrop-blur-md"
                style={{ left: b.x, top: b.y }}
              >
                <span className="select-none">{b.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSectionFixed
