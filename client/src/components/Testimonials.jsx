// src/components/Testimonials.jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sajjan Raj Vaidya',
      role: 'Musician',
      content: 'Working with Devendra was a transformative experience. His vision and attention to detail brought my music to life in ways I never imagined. He truly understands the art of visual storytelling.',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=200&q=80',
      rating: 5
    },
    {
      id: 2,
      name: '1974 AD',
      role: 'Rock Band',
      content: 'Devendra has directed multiple videos for us over the years. Each project pushes creative boundaries while capturing the essence of our music. He\'s not just a director; he\'s a collaborator who elevates everything.',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80',
      rating: 5
    },
    {
      id: 3,
      name: 'Bipul Chettri',
      role: 'Singer-Songwriter',
      content: 'The music video Devendra directed for "Sarangi" became an instant classic. His ability to capture the soul of Nepali folk music through visual medium is unparalleled. A true master of his craft.',
      image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=200&q=80',
      rating: 5
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="text-accent-teal">Artists Say</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Testimonials from musicians and artists I've had the privilege to work with
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-bg-dark p-8 md:p-12 rounded-2xl relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-6xl text-accent-teal/20">"</div>
              
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-accent-teal">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  {/* Rating Stars */}
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-accent-teal text-xl">★</span>
                    ))}
                  </div>
                  
                  <p className="text-text-secondary text-lg mb-6 italic">
                    "{testimonials[currentIndex].content}"
                  </p>
                  
                  <div>
                    <h4 className="text-xl font-semibold text-soft-highlight">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-accent-teal">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'w-8 bg-accent-teal' 
                        : 'bg-text-secondary hover:bg-accent-teal/50'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Testimonials