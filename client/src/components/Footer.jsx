// src/components/Footer.jsx
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube, 
  FaVimeoV, 
  FaLinkedinIn, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaArrowUp 
} from 'react-icons/fa'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'
import { GiMusicalNotes, GiTrophy } from 'react-icons/gi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Videos', path: '/videos' },
    { name: 'Awards', path: '/awards' },
    { name: 'Contact', path: '/contact' }
  ]

  const socialLinks = [
    { name: 'Facebook', icon: <FaFacebookF />, url: 'https://www.facebook.com/davendrap/photos' },
    { name: 'Instagram', icon: <FaInstagram />, url: 'https://instagram.com' },
    { name: 'YouTube', icon: <FaYoutube />, url: 'https://youtube.com' },
    { name: 'Vimeo', icon: <FaVimeoV />, url: 'https://vimeo.com' },
    { name: 'LinkedIn', icon: <FaLinkedinIn />, url: 'https://linkedin.com' }
  ]

  const contactInfo = {
    email: 'devendraraj75@gmail.com',
    phone: '+977 9849033876',
    location: 'Kathmandu, Nepal'
  }

  return (
    <footer className="bg-bg-secondary pt-16 pb-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-soft-highlight mb-4">Devendra Panday</h3>
            <p className="text-text-secondary mb-4">
              Award-winning Music Video & Film Director with 20+ years of experience in crafting compelling visual narratives.
            </p>
            <div className="flex items-center space-x-2">
              <GiMusicalNotes className="text-accent-teal" />
              <span className="text-text-secondary">350+ Music Videos</span>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <GiTrophy className="text-accent-teal" />
              <span className="text-text-secondary">25+ Awards</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-soft-highlight mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-accent-teal transition-colors flex items-center group"
                  >
                    <span className="mr-2 text-accent-teal opacity-0 group-hover:opacity-100 transition-opacity">
                      <HiOutlineArrowNarrowRight />
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-soft-highlight mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-accent-teal" />
                <a href={`mailto:${contactInfo.email}`} className="text-text-secondary hover:text-accent-teal transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-accent-teal" />
                <a href={`tel:${contactInfo.phone}`} className="text-text-secondary hover:text-accent-teal transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-accent-teal" />
                <span className="text-text-secondary">{contactInfo.location}</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-soft-highlight mb-4">Stay Connected</h3>
            <p className="text-text-secondary mb-4">Subscribe for updates on new projects and releases.</p>
            <form className="mb-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-bg-dark text-text-primary rounded-l-lg focus:outline-none focus:ring-1 focus:ring-accent-teal"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent-teal text-bg-dark rounded-r-lg hover:bg-soft-highlight transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </form>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-bg-dark rounded-full flex items-center justify-center hover:bg-accent-teal transition-all hover:scale-110 group"
                  aria-label={social.name}
                >
                  <span className="text-text-primary group-hover:text-bg-dark text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-teal/20 my-8"></div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="text-text-secondary text-sm">
            © {currentYear} Devendra Panday. All rights reserved.
          </div>
          
          <div className="text-text-secondary text-sm">
            Created by{' '}
            <a
              href="https://riseup-tech.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-teal hover:text-soft-highlight transition-colors font-medium"
            >
              Riseup-Tech Software Company
            </a>
          </div>

          <div className="flex space-x-4 text-sm">
            <Link to="/privacy" className="text-text-secondary hover:text-accent-teal transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-text-secondary hover:text-accent-teal transition-colors">
              Terms of Use
            </Link>
            <Link to="/sitemap" className="text-text-secondary hover:text-accent-teal transition-colors">
              Sitemap
            </Link>
          </div>
        </motion.div>

        {/* Back to Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-accent-teal text-bg-dark rounded-full flex items-center justify-center hover:bg-soft-highlight transition-colors shadow-lg hover:shadow-xl z-50"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </motion.button>
      </div>
    </footer>
  )
}

export default Footer
