// src/pages/Music.jsx (Enhanced)
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

const Music = () => {
  const [activeTab, setActiveTab] = useState('albums')

  const musicProjects = [
    {
      id: 1,
      title: 'Soul of Nepal',
      artist: 'Various Artists',
      role: 'Director',
      type: 'Music Album',
      year: '2023',
      tracks: 8,
      cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
      description: 'A compilation of contemporary Nepali music featuring top artists',
      collaborators: ['Sajjan Raj Vaidya', '1974 AD', 'Bipul Chettri']
    },
    {
      id: 2,
      title: 'Echoes of Himalaya',
      artist: '1974 AD',
      role: 'Director',
      type: 'Music Video Compilation',
      year: '2022',
      tracks: 5,
      cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
      description: 'A collection of rock anthems filmed across the Himalayas',
      collaborators: ['1974 AD', 'Nabin K Bhattarai']
    },
    {
      id: 3,
      title: 'Rhythms of Kathmandu',
      artist: 'Various Artists',
      role: 'Creative Director',
      type: 'Music Documentary',
      year: '2021',
      tracks: 10,
      cover: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=400&q=80',
      description: 'Documenting the vibrant music scene of Kathmandu valley',
      collaborators: ['Kutumba', 'Sukarma', 'Nepathya']
    },
    {
      id: 4,
      title: 'Folk Fusion',
      artist: 'Kutumba',
      role: 'Director',
      type: 'Live Concert Film',
      year: '2020',
      tracks: 12,
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=400&q=80',
      description: 'Traditional Nepali folk instruments in a contemporary setting',
      collaborators: ['Kutumba', 'Sukarma']
    }
  ]

  const playlists = [
    {
      id: 1,
      name: 'Director\'s Choice 2023',
      tracks: 15,
      duration: '1h 15m',
      cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Nepali Rock Classics',
      tracks: 12,
      duration: '55m',
      cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Folk Stories',
      tracks: 20,
      duration: '1h 30m',
      cover: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=400&q=80'
    }
  ]

  return (
    <>
      <Helmet>
        <title>Music Projects - Devendra Panday</title>
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Music <span className="text-accent-teal">Projects</span>
            </h1>
            <p className="text-text-secondary text-xl max-w-2xl mx-auto">
              Exploring the intersection of music and visual storytelling
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            {['albums', 'playlists', 'collaborations'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-accent-teal text-bg-dark'
                    : 'bg-bg-secondary text-text-secondary hover:bg-accent-teal/20'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'albums' && (
              <div className="grid md:grid-cols-2 gap-8">
                {musicProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-bg-secondary rounded-lg overflow-hidden group hover:transform hover:scale-[1.02] transition-all"
                  >
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3">
                        <img
                          src={project.cover}
                          alt={project.title}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-xl font-semibold group-hover:text-accent-teal transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-accent-teal text-sm">{project.year}</span>
                        </div>
                        <p className="text-soft-highlight mb-2">{project.artist}</p>
                        <p className="text-text-secondary text-sm mb-4">{project.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-text-secondary">Tracks: {project.tracks}</span>
                          <span className="text-text-secondary">Role: {project.role}</span>
                        </div>
                        <div className="mt-4">
                          <p className="text-text-secondary text-sm mb-2">Collaborators:</p>
                          <div className="flex flex-wrap gap-2">
                            {project.collaborators.map((collab, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 bg-bg-dark text-text-secondary rounded text-xs"
                              >
                                {collab}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'playlists' && (
              <div className="grid md:grid-cols-3 gap-6">
                {playlists.map((playlist, index) => (
                  <motion.div
                    key={playlist.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-bg-secondary rounded-lg p-6 text-center group cursor-pointer hover:transform hover:scale-105 transition-all"
                  >
                    <img
                      src={playlist.cover}
                      alt={playlist.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover group-hover:scale-110 transition-transform"
                    />
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-teal">
                      {playlist.name}
                    </h3>
                    <p className="text-text-secondary">
                      {playlist.tracks} tracks • {playlist.duration}
                    </p>
                    <button className="mt-4 px-4 py-2 bg-accent-teal text-bg-dark rounded-lg hover:bg-soft-highlight transition-colors">
                      Listen Now
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'collaborations' && (
              <div className="bg-bg-secondary p-8 rounded-lg text-center">
                <h3 className="text-2xl font-semibold mb-4 text-soft-highlight">
                  Featured Collaborations
                </h3>
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 border border-accent-teal/20 rounded-lg">
                    <p className="text-4xl mb-2">🎤</p>
                    <h4 className="text-xl font-semibold mb-2">200+ Artists</h4>
                    <p className="text-text-secondary">Worked with Nepal's finest musicians</p>
                  </div>
                  <div className="p-6 border border-accent-teal/20 rounded-lg">
                    <p className="text-4xl mb-2">🎵</p>
                    <h4 className="text-xl font-semibold mb-2">15+ Albums</h4>
                    <p className="text-text-secondary">Complete visual albums directed</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Music Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { value: '350+', label: 'Music Videos', icon: '🎬' },
              { value: '200+', label: 'Artists', icon: '🎤' },
              { value: '15+', label: 'Albums', icon: '💿' },
              { value: '100M+', label: 'Streams', icon: '🎧' }
            ].map((stat, index) => (
              <div key={index} className="bg-bg-secondary p-6 rounded-lg text-center group hover:bg-accent-teal/10 transition-all">
                <span className="text-4xl mb-2 block group-hover:scale-110 transition-transform">
                  {stat.icon}
                </span>
                <div className="text-2xl font-bold text-accent-teal mb-1">{stat.value}</div>
                <div className="text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default Music