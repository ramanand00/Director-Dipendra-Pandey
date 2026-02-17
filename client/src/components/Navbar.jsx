import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/home', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/biography', label: 'Biography' },
    { path: '/experience', label: 'Experience' },
    { path: '/videos', label: 'Videos' },
    { path: '/music', label: 'Music' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/awards', label: 'Awards' },
    { path: '/blogs', label: 'Blogs' },
    { path: '/contact', label: 'Contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-bg-dark/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/home"
            className="text-2xl font-bold text-accent-teal hover:text-soft-highlight transition-colors"
          >
            DP
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-10 font-medium text-text-secondary">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative group hover:text-accent-teal transition-colors ${
                  location.pathname === item.path ? 'text-accent-teal' : ''
                }`}
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-accent-teal transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col justify-center items-center gap-1 focus:outline-none"
          >
            <span
              className={`block w-7 h-0.5 bg-accent-teal rounded transform transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-7 h-0.5 bg-accent-teal rounded transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-7 h-0.5 bg-accent-teal rounded transform transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-4 bg-bg-dark/95 backdrop-blur-md rounded-b-xl py-6 px-6 mt-2 shadow-xl">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block text-lg font-medium transition-colors hover:text-accent-teal ${
                      location.pathname === item.path ? 'text-accent-teal' : 'text-text-secondary'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
