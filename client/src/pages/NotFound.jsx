// src/pages/NotFound.jsx
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const NotFound = () => {
  const navigate = useNavigate()
  const [count, setCount] = useState(8)

  // Auto redirect countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        if (c === 1) navigate('/home')
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [navigate])

  const particles = [
    { size: 2, x: '8%', y: '20%' },
    { size: 3, x: '70%', y: '25%' },
    { size: 2, x: '55%', y: '85%' },
    { size: 2.5, x: '85%', y: '65%' },
    { size: 1.5, x: '30%', y: '60%' },
  ]

  return (
    <>
      <Helmet>
        <title>404 — Scene Not Found</title>
      </Helmet>

      {/* FULLSCREEN TAKEOVER */}
      <div className="fixed inset-0 z-[9999] overflow-hidden bg-gradient-to-br from-[#0B1F26] via-[#0F2D3A] to-black flex items-center justify-center">

        {/* Film grain */}
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>

        {/* Floating particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent-teal opacity-20"
            style={{
              width: `${p.size}rem`,
              height: `${p.size}rem`,
              top: p.y,
              left: p.x,
            }}
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{
              duration: 7 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40"></div>

        {/* Content */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-3xl"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          {/* Glitch 404 */}
          <motion.h1
            className="text-[8rem] md:text-[11rem] font-extrabold text-accent-teal mb-4 tracking-widest relative"
            animate={{
              textShadow: [
                '0 0 10px #00FFD1',
                '0 0 35px #00FFD1',
                '0 0 10px #00FFD1',
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            404
          </motion.h1>

          <motion.p
            className="uppercase tracking-[0.3em] text-soft-highlight text-sm mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Missing Frame
          </motion.p>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Scene Not Found
          </h2>

          <p className="text-text-secondary mb-8 leading-relaxed">
            This scene was cut during editing, lost in the timeline,
            or never made it into the final release.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link to="/home">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-accent-teal text-bg-dark font-semibold rounded-xl shadow-lg"
              >
                🎬 Back to Home
              </motion.button>
            </Link>

            <span className="text-text-secondary text-sm">
              Redirecting in <span className="text-accent-teal">{count}</span>s
            </span>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export default NotFound
