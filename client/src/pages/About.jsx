// src/pages/About.jsx (Enhanced with Director's Image)
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useState } from 'react'

const About = () => {
  const [imageLoaded, setImageLoaded] = useState(false)
  
  const directorImage = "https://www.artistofnepal.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fartist-of-nepal%2Fimage%2Fupload%2Fv1702025456%2Fdevendra_panday_hn82fx.jpg&w=1920&q=75"
  
  const directorImages = [
    {
      url: directorImage,
      caption: "Devendra Panday on set",
      alt: "Devendra Panday directing on set"
    },
    {
      url: "https://images.unsplash.com/photo-1470076875955-6196f4f44c0c?auto=format&fit=crop&w=800&q=80",
      caption: "Behind the scenes",
      alt: "Devendra Panday behind camera"
    },
    {
      url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
      caption: "Award ceremony",
      alt: "Devendra Panday receiving award"
    }
  ]

  const clientInfo = {
    name: 'Devendra Panday',
    mobile: '9849033876',
    email: 'devendraraj75@gmail.com',
    occupation: 'Music Video & Film Director',
    experience: '20+ years',
    directed: '350+ music videos',
    films: '8 feature films',
    awards: '25+ awards',
    based: 'Kathmandu, Nepal'
  }

  const experience = [
    {
      period: '2003 - Present',
      role: 'Music Video Director',
      company: 'Independent',
      description: 'Directed 350+ music videos for top Nepali artists including 1974 AD, Sajjan Raj Vaidya, Bipul Chettri, and Sabin Rai'
    },
    {
      period: '2010 - Present',
      role: 'Film Director',
      company: 'Independent',
      description: 'Directed 8 feature films including award-winning "Katha" and "Bato". Multiple films selected for international film festivals'
    },
    {
      period: '2015 - Present',
      role: 'Creative Director',
      company: 'Various Production Houses',
      description: 'Creative direction for commercials, documentaries, and branded content for national and international brands'
    },
    {
      period: '2018 - Present',
      role: 'Mentor & Workshop Facilitator',
      company: 'Film Institutes',
      description: 'Conducted workshops on music video direction and cinematography at leading film institutes'
    }
  ]

  const skills = [
    { name: 'Direction', level: 95 },
    { name: 'Cinematography', level: 90 },
    { name: 'Screenwriting', level: 85 },
    { name: 'Editing', level: 80 },
    { name: 'Production', level: 90 },
    { name: 'Color Grading', level: 75 },
    { name: 'Storyboarding', level: 88 },
    { name: 'Artist Direction', level: 92 }
  ]

  const achievements = [
    { icon: '🎬', count: '350+', label: 'Music Videos' },
    { icon: '🎥', count: '8', label: 'Feature Films' },
    { icon: '🏆', count: '25+', label: 'Awards' },
    { icon: '🌍', count: '15+', label: 'Countries' },
    { icon: '🎤', count: '200+', label: 'Artists' },
    { icon: '📺', count: '100M+', label: 'Views' }
  ]

  return (
    <>
      <Helmet>
        <title>About Devendra Panday - Director Profile & Experience</title>
        <meta name="description" content="Learn about Devendra Panday, award-winning Music Video & Film Director with 20+ years of experience. Directed 350+ music videos and 8 feature films." />
        <meta property="og:title" content="About Devendra Panday - Director Profile" />
        <meta property="og:description" content="Award-winning director with 20+ years of experience in music videos and films" />
        <meta property="og:image" content={directorImage} />
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header with Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-accent-teal">Devendra Panday</span>
            </h1>
            <p className="text-text-secondary text-xl max-w-3xl mx-auto mb-12">
              Award-winning Music Video & Film Director with over two decades of experience 
              in crafting compelling visual narratives
            </p>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {directorImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group overflow-hidden rounded-lg"
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white text-sm">{image.caption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievement Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-bg-secondary p-4 rounded-lg text-center group"
              >
                <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform">
                  {achievement.icon}
                </span>
                <div className="text-xl font-bold text-accent-teal">{achievement.count}</div>
                <div className="text-xs text-text-secondary">{achievement.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Personal Info & Contact */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-bg-secondary p-8 rounded-lg sticky top-24">
                {/* Director's Photo */}
                <div className="relative mb-6">
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-bg-dark/50 rounded-lg">
                      <div className="w-12 h-12 border-4 border-accent-teal border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                  <img
                    src={directorImage}
                    alt="Devendra Panday"
                    onLoad={() => setImageLoaded(true)}
                    className={`w-full h-64 object-cover rounded-lg transition-opacity duration-500 ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div className="absolute bottom-2 right-2 bg-accent-teal text-bg-dark px-3 py-1 rounded-full text-sm font-semibold">
                    Director
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-soft-highlight">{clientInfo.name}</h2>
                  <p className="text-accent-teal">{clientInfo.occupation}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-accent-teal text-xl">📞</span>
                    <div>
                      <p className="text-text-secondary text-sm">Phone</p>
                      <a href={`tel:${clientInfo.mobile}`} className="hover:text-accent-teal transition-colors">
                        {clientInfo.mobile}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className="text-accent-teal text-xl">✉️</span>
                    <div>
                      <p className="text-text-secondary text-sm">Email</p>
                      <a href={`mailto:${clientInfo.email}`} className="hover:text-accent-teal transition-colors break-all">
                        {clientInfo.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className="text-accent-teal text-xl">📍</span>
                    <div>
                      <p className="text-text-secondary text-sm">Based in</p>
                      <p className="font-semibold">{clientInfo.based}</p>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-accent-teal/20">
                  <div>
                    <p className="text-text-secondary text-sm">Experience</p>
                    <p className="text-xl font-bold text-accent-teal">{clientInfo.experience}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary text-sm">Awards</p>
                    <p className="text-xl font-bold text-accent-teal">{clientInfo.awards}</p>
                  </div>
                </div>

                {/* Quick Contact Button */}
                <a
                  href="/contact"
                  className="block mt-6 text-center px-6 py-3 bg-accent-teal text-bg-dark rounded-lg hover:bg-soft-highlight transition-colors transform hover:scale-105"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>

            {/* Right Column - Bio, Experience, Skills */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Biography */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Biography</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>
                    With over two decades of experience in the film and music video industry, 
                    I've had the privilege of telling stories through the most powerful medium 
                    known to humanity - cinema. Each frame is an opportunity to evoke emotion, 
                    each cut a chance to create rhythm, and each project a new adventure in 
                    visual storytelling.
                  </p>
                  <p>
                    Having directed more than 350 music videos and numerous films, I've learned 
                    that the heart of any great project lies in authentic collaboration and 
                    unwavering dedication to the craft. I believe in pushing boundaries while 
                    staying true to the essence of the story.
                  </p>
                  <p>
                    My journey began in 2003 as an assistant director, and over the years, 
                    I've had the opportunity to work with Nepal's finest musical talents and 
                    production houses. Each project has been a learning experience, shaping 
                    my vision and approach to visual storytelling.
                  </p>
                </div>
              </div>

              {/* Experience Timeline */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Professional Experience</h2>
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-accent-teal before:rounded-full"
                    >
                      <p className="text-accent-teal text-sm mb-1">{exp.period}</p>
                      <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
                      <p className="text-soft-highlight mb-2">{exp.company}</p>
                      <p className="text-text-secondary">{exp.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Skills & Expertise</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-text-secondary">{skill.name}</span>
                        <span className="text-accent-teal">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-bg-dark rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="bg-accent-teal h-2 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Education</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-bg-dark rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">Master of Fine Arts</h3>
                    <p className="text-accent-teal">Film Direction</p>
                    <p className="text-text-secondary">National Film Institute</p>
                    <p className="text-text-secondary text-sm">2002-2004</p>
                  </div>
                  <div className="p-4 bg-bg-dark rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">Bachelor of Arts</h3>
                    <p className="text-accent-teal">Media Studies</p>
                    <p className="text-text-secondary">Tribhuvan University</p>
                    <p className="text-text-secondary text-sm">1998-2002</p>
                  </div>
                </div>
              </div>

              {/* Notable Collaborations */}
              <div className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Notable Collaborations</h2>
                <div className="flex flex-wrap gap-3">
                  {['1974 AD', 'Sajjan Raj Vaidya', 'Bipul Chettri', 'Sabin Rai', 'Kutumba', 'Nabin K Bhattarai', 'Kali Prasad Baskota'].map((artist, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-bg-dark text-text-secondary rounded-full hover:bg-accent-teal hover:text-bg-dark transition-colors cursor-pointer"
                    >
                      {artist}
                    </span>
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

export default About