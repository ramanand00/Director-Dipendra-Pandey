// src/pages/Contact.jsx (Enhanced with Map)
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'music-video',
    budget: '',
    timeline: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [formErrors, setFormErrors] = useState({})

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    const errors = {}
    if (!formData.name) errors.name = 'Name is required'
    if (!formData.email) errors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Email is invalid'
    if (!formData.message) errors.message = 'Message is required'
    return errors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length === 0) {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormErrors({})
      setTimeout(() => setSubmitted(false), 5000)
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'music-video',
        budget: '',
        timeline: '',
        message: ''
      })
    } else {
      setFormErrors(errors)
    }
  }

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      value: '9849033876',
      link: 'tel:9849033876'
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'devendraraj75@gmail.com',
      link: 'mailto:devendraraj75@gmail.com'
    },
    {
      icon: '📍',
      title: 'Studio Location',
      value: 'Kathmandu, Nepal',
      link: 'https://maps.google.com/?q=Kathmandu,Nepal'
    },
    {
      icon: '🕒',
      title: 'Working Hours',
      value: 'Mon-Fri: 9AM - 6PM',
      link: null
    }
  ]

  return (
    <>
      <Helmet>
        <title>Contact Devendra Panday - Film Director</title>
        <meta name="description" content="Get in touch with Devendra Panday for music video and film projects. Collaborate with an award-winning director with 20+ years of experience." />
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Let's <span className="text-accent-teal">Collaborate</span>
            </h1>
            <p className="text-text-secondary text-xl max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear about it. Let's create something extraordinary together.
            </p>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-bg-secondary p-6 rounded-lg text-center group cursor-pointer"
              >
                <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">
                  {info.icon}
                </span>
                <h3 className="text-lg font-semibold mb-2 text-soft-highlight">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    target={info.title === 'Studio Location' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-accent-teal transition-colors"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-text-secondary">{info.value}</p>
                )}
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-bg-secondary p-8 rounded-lg"
            >
              <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">
                Send a Message
              </h2>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-accent-teal/20 border border-accent-teal rounded-lg text-accent-teal"
                >
                  Thank you for your message! I'll get back to you within 24-48 hours.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-text-secondary mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal ${
                        formErrors.name ? 'border-red-500' : ''
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-text-secondary mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal ${
                        formErrors.email ? 'border-red-500' : ''
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-text-secondary mb-2">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-text-secondary mb-2">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
                    >
                      <option value="music-video">Music Video</option>
                      <option value="film">Feature Film</option>
                      <option value="commercial">Commercial</option>
                      <option value="documentary">Documentary</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-text-secondary mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
                    >
                      <option value="">Select budget</option>
                      <option value="under-5k">Under $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k+">$50,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-text-secondary mb-2">
                    Timeline
                  </label>
                  <input
                    type="text"
                    id="timeline"
                    name="timeline"
                    placeholder="e.g., Within 3 months"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-text-secondary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal ${
                      formErrors.message ? 'border-red-500' : ''
                    }`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                  {formErrors.message && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent-teal text-bg-dark font-semibold rounded-lg hover:bg-soft-highlight transition-all transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Map */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">
                  Studio Location
                </h2>
                <div className="aspect-video w-full rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d226367.26497316704!2d85.24226985!3d27.7089425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2sus!4v1645564723456!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="w-full h-full"
                  ></iframe>
                </div>
                <p className="text-text-secondary mt-4">
                  <span className="text-accent-teal">📍</span> Based in Kathmandu, available for projects worldwide
                </p>
              </div>

              {/* Quick Response */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4 text-soft-highlight">
                  Quick Response
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-accent-teal text-xl">⚡</span>
                    <p className="text-text-secondary">Typically replies within 24 hours</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-accent-teal text-xl">🌍</span>
                    <p className="text-text-secondary">Available for international projects</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-accent-teal text-xl">🤝</span>
                    <p className="text-text-secondary">Virtual meetings available</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4 text-soft-highlight">
                  Connect on Social
                </h2>
                <div className="flex gap-4">
                  {['Facebook', 'Instagram', 'YouTube', 'Vimeo'].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-12 h-12 bg-bg-dark rounded-full flex items-center justify-center hover:bg-accent-teal transition-all hover:scale-110 group"
                    >
                      <span className="group-hover:text-bg-dark">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact