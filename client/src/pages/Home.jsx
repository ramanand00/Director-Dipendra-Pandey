// src/pages/Home.jsx (Enhanced)
import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import FeaturedWork from '../components/FeaturedWork'
import AwardsShowcase from '../components/AwardsShowcase'
import Testimonials from '../components/Testimonials'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Devendra Panday - Award-Winning Music Video & Film Director</title>
        <meta name="description" content="Official website of Devendra Panday, acclaimed director with 20+ years of experience and 350+ music videos. Explore award-winning work in film and music video direction." />
        <meta property="og:title" content="Devendra Panday - Music Video & Film Director" />
        <meta property="og:description" content="Experience cinematic storytelling at its finest" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1470076875955-6196f4f44c0c?auto=format&fit=crop&w=1200&q=80" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <FeaturedWork />
        <AwardsShowcase />
        <Testimonials />
      </motion.div>
    </>
  )
}

export default Home