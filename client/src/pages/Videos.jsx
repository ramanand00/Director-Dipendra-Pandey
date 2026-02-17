// src/pages/Videos.jsx (Enhanced)
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'

const Videos = () => {
  const [filter, setFilter] = useState('all')
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['all', 'pop', 'rock', 'folk', 'patriotic', 'documentary']
  
  const musicVideos = [
    {
      id: 1,
      title: 'Timro Maya',
      artist: 'Sajjan Raj Vaidya',
      role: 'Director',
      releaseDate: '2023-08-15',
      category: 'pop',
      thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '4:30',
      views: '2.5M',
      likes: '150K',
      description: 'A visual masterpiece capturing the essence of modern love',
      awards: ['Best Music Video 2023']
    },
    {
      id: 2,
      title: 'Mero Desh',
      artist: '1974 AD',
      role: 'Director',
      releaseDate: '2022-11-20',
      category: 'rock',
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '5:15',
      views: '1.8M',
      likes: '120K',
      description: 'Powerful rock anthem brought to life through cinematic visuals',
      awards: ['Best Cinematography']
    },
    {
      id: 3,
      title: 'Sarangi',
      artist: 'Bipul Chettri',
      role: 'Director',
      releaseDate: '2021-06-10',
      category: 'folk',
      thumbnail: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '4:45',
      views: '3.1M',
      likes: '200K',
      description: 'Folk music meets contemporary visual storytelling',
      awards: ['Viewers Choice Award']
    },
    {
      id: 4,
      title: 'Laijaauna',
      artist: 'Sabin Rai',
      role: 'Director',
      releaseDate: '2020-03-22',
      category: 'pop',
      thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '4:20',
      views: '2.2M',
      likes: '180K',
      description: 'Emotional narrative woven through beautiful imagery',
      awards: ['Best Direction']
    },
    {
      id: 5,
      title: 'Nepali Ho',
      artist: 'Kali Prasad Baskota',
      role: 'Director',
      releaseDate: '2019-12-05',
      category: 'patriotic',
      thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '5:00',
      views: '4.5M',
      likes: '300K',
      description: 'A tribute to Nepal that resonated with millions',
      awards: ['National Pride Award']
    },
    {
      id: 6,
      title: 'Himalaya',
      artist: 'Various Artists',
      role: 'Director',
      releaseDate: '2023-01-15',
      category: 'documentary',
      thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '8:30',
      views: '1.2M',
      likes: '90K',
      description: 'Documentary capturing the spirit of the Himalayas',
      awards: ['Best Documentary']
    }
  ]

  const filteredVideos = musicVideos.filter(video => {
    const matchesCategory = filter === 'all' || video.category === filter
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.artist.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Helmet>
        <title>Music Videos - Devendra Panday | 350+ Videos</title>
        <meta name="description" content="Explore Devendra Panday's extensive portfolio of 350+ music videos featuring top Nepali artists. Award-winning direction and cinematic visuals." />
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
              Music <span className="text-accent-teal">Videos</span>
            </h1>
            <p className="text-text-secondary text-xl max-w-2xl mx-auto">
              A cinematic journey through 350+ music videos spanning two decades of creative collaboration
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="w-full md:w-96">
                <input
                  type="text"
                  placeholder="Search videos or artists..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-bg-secondary text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-full capitalize transition-all ${
                      filter === cat
                        ? 'bg-accent-teal text-bg-dark'
                        : 'bg-bg-secondary text-text-secondary hover:bg-accent-teal/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Video Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedVideo(video)}
                >
                  <div className="relative overflow-hidden rounded-lg aspect-video bg-bg-secondary">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-0 group-hover:scale-100">
                      <div className="w-16 h-16 bg-accent-teal rounded-full flex items-center justify-center shadow-2xl hover:bg-soft-highlight transition-colors">
                        <span className="text-2xl ml-1">▶</span>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-2 right-2 bg-bg-dark/90 text-text-secondary px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>

                    {/* Award Badge */}
                    {video.awards && (
                      <div className="absolute top-2 left-2 bg-accent-teal text-bg-dark px-2 py-1 rounded-full text-xs font-semibold">
                        🏆 Award Winner
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xl font-semibold group-hover:text-accent-teal transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-soft-highlight">{video.artist}</p>
                    <div className="flex items-center justify-between mt-2 text-sm text-text-secondary">
                      <span>{video.views} views</span>
                      <span>{video.likes} likes</span>
                      <span>{video.releaseDate.split('-')[0]}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-20 bg-bg-secondary p-8 rounded-lg"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-accent-teal mb-2">350+</div>
                <div className="text-text-secondary">Total Videos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent-teal mb-2">200+</div>
                <div className="text-text-secondary">Artists</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent-teal mb-2">100M+</div>
                <div className="text-text-secondary">Total Views</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent-teal mb-2">25+</div>
                <div className="text-text-secondary">Awards</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 text-white hover:text-accent-teal transition-colors text-xl"
              >
                Close ✕
              </button>
              
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  allowFullScreen
                ></iframe>
              </div>
              
              <div className="mt-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedVideo.title}</h3>
                    <p className="text-soft-highlight">{selectedVideo.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-accent-teal">Role: {selectedVideo.role}</p>
                    <p className="text-text-secondary">{selectedVideo.views} views</p>
                  </div>
                </div>
                <p className="mt-4 text-text-secondary">{selectedVideo.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Videos