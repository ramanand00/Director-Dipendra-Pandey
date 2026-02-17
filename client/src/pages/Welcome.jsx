// src/pages/Welcome.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'

// Typing effect for subtitle
const TypingText = ({ text, speed = 100 }) => {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i === text.length) clearInterval(interval)
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return <span>{displayed}</span>
}

const Welcome = () => {
  const navigate = useNavigate()
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        navigate('/home')
      }, 1000)
    }, 5000)

    return () => clearTimeout(timer)
  }, [navigate])

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
    exit: { opacity: 0, transition: { duration: 1 } },
  }

  const textVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 120 },
    },
  }

  const loaderVariant = {
    animate: { rotate: 360, scale: [1, 1.3, 1] },
    transition: { repeat: Infinity, duration: 1.2, ease: 'linear' },
  }

  const floatVariant = {
    animate: {
      y: [0, -15, 0],
      transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
    },
  }

  // Floating cinematic particles
  const particles = [
    { size: 2, x: '10%', y: '20%', delay: 0 },
    { size: 3, x: '70%', y: '30%', delay: 1 },
    { size: 2, x: '50%', y: '80%', delay: 2 },
    { size: 2, x: '80%', y: '70%', delay: 1.5 },
  ]

  return (
    <>
      <Helmet>
        <title>Devendra Panday - Director</title>
      </Helmet>

      <AnimatePresence>
        {!fadeOut && (
          <motion.div
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg')",
            }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Dark cinematic overlay */}
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            {/* Floating particles */}
            {particles.map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-accent-teal opacity-30 z-10"
                style={{
                  width: `${p.size}rem`,
                  height: `${p.size}rem`,
                  top: p.y,
                  left: p.x,
                }}
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5 + i,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Main Content */}
            <motion.div
              className="relative z-20 text-center"
              variants={floatVariant}
              animate="animate"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-extrabold mb-4 text-accent-teal tracking-wide"
                variants={textVariant}
                animate={{
                  textShadow: [
                    '0 0 10px #00FFD1',
                    '0 0 20px #00FFD1',
                    '0 0 10px #00FFD1',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Director
              </motion.h1>

              <motion.h1
                className="text-6xl md:text-8xl font-extrabold mb-4 text-accent-teal tracking-wide"
                variants={textVariant}
                animate={{
                  textShadow: [
                    '0 0 10px #00FFD1',
                    '0 0 20px #00FFD1',
                    '0 0 10px #00FFD1',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Devendra Panday
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-soft-highlight mb-8"
                variants={textVariant}
              >
                <TypingText
                  text="Music Video & Film Director"
                  speed={100}
                />
              </motion.p>

              <motion.div className="flex justify-center" variants={textVariant}>
                <motion.div
                  className="w-16 h-16 border-4 border-accent-teal border-t-transparent rounded-full"
                  variants={loaderVariant}
                  animate="animate"
                />
              </motion.div>
            </motion.div>

            {/* Skip Intro Button */}
            <motion.button
              className="absolute bottom-8 right-8 z-20 px-4 py-2 rounded-lg bg-accent-teal text-black font-semibold hover:scale-105 transition"
              onClick={() => navigate('/home')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 2 } }}
            >
              Skip Intro
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Welcome
