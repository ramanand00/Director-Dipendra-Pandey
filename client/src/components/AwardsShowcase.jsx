// src/components/AwardsShowcase.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const AwardsShowcase = () => {
  const [filter, setFilter] = useState('all')

  const awards = [
    {
      id: 1,
      ceremony: 'National Film Awards',
      category: 'Best Music Video Director',
      work: 'Timro Maya',
      year: '2023',
      result: 'Winner',
      icon: '🏆',
      description: 'Recognized for exceptional direction and visual storytelling'
    },
    {
      id: 2,
      ceremony: 'Music Video Festival',
      category: 'Best Cinematography',
      work: 'Mero Desh',
      year: '2022',
      result: 'Winner',
      icon: '🎥',
      description: 'Awarded for groundbreaking visual aesthetics'
    },
    {
      id: 3,
      ceremony: 'South Asian Film Awards',
      category: 'Best Director',
      work: 'Katha',
      year: '2022',
      result: 'Winner',
      icon: '🎬',
      description: 'Excellence in feature film direction'
    },
    {
      id: 4,
      ceremony: 'International Film Festival',
      category: 'Jury Award',
      work: 'Bato',
      year: '2020',
      result: 'Winner',
      icon: '🌟',
      description: 'Special recognition for artistic merit'
    },
    {
      id: 5,
      ceremony: 'Nepal Music Awards',
      category: 'Best Video',
      work: 'Sarangi',
      year: '2021',
      result: 'Winner',
      icon: '🎵',
      description: 'Best music video of the year'
    },
    {
      id: 6,
      ceremony: 'Asia Pacific Film Festival',
      category: 'Best Film',
      work: 'Katha',
      year: '2022',
      result: 'Nominee',
      icon: '🎯',
      description: 'Nominated for best feature film'
    }
  ]

  const filteredAwards = filter === 'all' 
    ? awards 
    : awards.filter(award => award.result.toLowerCase() === filter)

  return (
    <section className="py-20 bg-bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Awards & <span className="text-accent-teal">Recognition</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Celebrating excellence in filmmaking and music video direction
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          {['all', 'winner', 'nominee'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full capitalize transition-all ${
                filter === type
                  ? 'bg-accent-teal text-bg-dark'
                  : 'bg-bg-secondary text-text-secondary hover:bg-accent-teal/20'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredAwards.map((award, index) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-bg-secondary rounded-lg p-6 hover:transform hover:scale-105 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl group-hover:scale-110 transition-transform">
                    {award.icon}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    award.result === 'Winner' 
                      ? 'bg-accent-teal/20 text-accent-teal' 
                      : 'bg-soft-highlight/20 text-soft-highlight'
                  }`}>
                    {award.result}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold mb-2">{award.ceremony}</h3>
                <p className="text-soft-highlight mb-2">{award.category}</p>
                <p className="text-text-secondary mb-3">Work: {award.work}</p>
                <p className="text-text-secondary text-sm mb-4">{award.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-accent-teal font-semibold">{award.year}</span>
                  <button className="text-text-secondary hover:text-accent-teal transition-colors">
                    Learn More →
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Achievement Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '25+', label: 'Total Awards', icon: '🏆' },
            { value: '18', label: 'National Wins', icon: '🇳🇵' },
            { value: '7', label: 'International', icon: '🌍' },
            { value: '35+', label: 'Nominations', icon: '⭐' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center bg-bg-secondary p-6 rounded-lg group hover:bg-accent-teal/10 transition-all"
            >
              <span className="text-4xl mb-2 block group-hover:scale-110 transition-transform">
                {stat.icon}
              </span>
              <div className="text-3xl font-bold text-accent-teal mb-1">{stat.value}</div>
              <div className="text-text-secondary">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AwardsShowcase