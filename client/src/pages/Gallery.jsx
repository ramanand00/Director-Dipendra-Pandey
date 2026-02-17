// src/pages/Gallery.jsx
import { Helmet } from 'react-helmet-async'
import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HiHeart, 
  HiOutlineHeart, 
  HiMagnifyingGlass,
  HiXMark,
  HiChevronLeft,
  HiChevronRight,
  HiSquares2X2,
  HiBars3,
  HiCalendar,
  HiMapPin,
  HiCamera,
  HiOutlinePhoto
} from 'react-icons/hi2'

import { BsSortDown, BsSortUp } from 'react-icons/bs'
import { MdCategory, MdFilterList } from 'react-icons/md'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [viewMode, setViewMode] = useState('grid')
  const [likedImages, setLikedImages] = useState([])
  const [showLikedOnly, setShowLikedOnly] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const categories = ['All', 'Behind the Scenes', 'Film Sets', 'Events', 'Portraits']

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg',
      category: 'Behind the Scenes',
      title: 'Crew on Film Set',
      description: 'A dedicated film crew working together to capture the perfect shot during an intense filming session.',
      date: '2024-01-15',
      location: 'Mumbai Film City',
      photographer: 'Rajesh Kumar'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/713055/pexels-photo-713055.jpeg',
      category: 'Film Sets',
      title: 'Director With Camera',
      description: 'The director carefully framing the next scene, ensuring every detail aligns with the creative vision.',
      date: '2024-02-20',
      location: 'Film Studio, Andheri',
      photographer: 'Priya Sharma'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/21014/pexels-photo.jpg',
      category: 'Events',
      title: 'Award Ceremony',
      description: 'A glamorous evening celebrating cinematic achievements with industry professionals and artists.',
      date: '2024-03-10',
      location: 'JW Marriott, Mumbai',
      photographer: 'Amit Singh'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/32439172/pexels-photo-32439172.jpeg',
      category: 'Portraits',
      title: 'Cinematic Director Portrait',
      description: 'A dramatic portrait capturing the artistic essence and vision of a film director at work.',
      date: '2024-01-05',
      location: 'Photo Studio, Bandra',
      photographer: 'Neha Gupta'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/4914351/pexels-photo-4914351.jpeg',
      category: 'Behind the Scenes',
      title: 'Filmmaking Crew in Action',
      description: 'The crew coordinating complex camera movements and lighting setups for a crucial scene.',
      date: '2024-02-28',
      location: 'Outdoor Location, Lonavala',
      photographer: 'Vikram Mehta'
    },
    {
      id: 6,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl-Iwl4rgDyerC32IU0mIPq_Z7iHZUAJH6Jq9IQS-OJ3pvyD0IV75dFQQ&s',
      category: 'Events',
      title: 'Film Premiere Night',
      description: 'Stars and filmmakers walking the red carpet at an exciting film premiere event.',
      date: '2024-03-15',
      location: 'INOX Theatre, Nariman Point',
      photographer: 'Sanjay Patel'
    },
    {
      id: 7,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQESMmT3pNNWZ_i9tVc4ZjkEHp65wWJvT8UGw&s',
      category: 'Film Sets',
      title: 'Professional Film Set',
      description: 'A bustling film set with professional equipment and crew members preparing for the next take.',
      date: '2024-02-12',
      location: 'Film Studio, Goregaon',
      photographer: 'Deepa Krishnan'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      category: 'Portraits',
      title: 'Director Portrait',
      description: 'An intimate portrait showcasing the thoughtful and creative nature of a film director.',
      date: '2024-01-22',
      location: 'Art District, Kala Ghoda',
      photographer: 'Rahul Verma'
    },
  ]

  useEffect(() => {
    const savedLikes = localStorage.getItem('likedImages')
    if (savedLikes) {
      setLikedImages(JSON.parse(savedLikes))
    }
  }, [])

  const filteredAndSortedImages = useMemo(() => {
    let filtered = [...galleryImages]

    if (activeCategory !== 'All') {
      filtered = filtered.filter(img => img.category === activeCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(img => 
        img.title.toLowerCase().includes(query) ||
        img.description.toLowerCase().includes(query) ||
        img.location.toLowerCase().includes(query) ||
        img.photographer.toLowerCase().includes(query)
      )
    }

    if (showLikedOnly) {
      filtered = filtered.filter(img => likedImages.includes(img.id))
    }

    switch(sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'alphabetical':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return filtered
  }, [activeCategory, searchQuery, sortBy, showLikedOnly, likedImages])

  const handleLike = (imageId, e) => {
    e.stopPropagation()
    let updatedLikes
    if (likedImages.includes(imageId)) {
      updatedLikes = likedImages.filter(id => id !== imageId)
    } else {
      updatedLikes = [...likedImages, imageId]
    }
    setLikedImages(updatedLikes)
    localStorage.setItem('likedImages', JSON.stringify(updatedLikes))
  }

  const handlePrevious = () => {
    const currentIndex = filteredAndSortedImages.findIndex(img => img.id === selectedImage.id)
    if (currentIndex > 0) {
      setSelectedImage(filteredAndSortedImages[currentIndex - 1])
    }
  }

  const handleNext = () => {
    const currentIndex = filteredAndSortedImages.findIndex(img => img.id === selectedImage.id)
    if (currentIndex < filteredAndSortedImages.length - 1) {
      setSelectedImage(filteredAndSortedImages[currentIndex + 1])
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return
      
      if (e.key === 'ArrowLeft') {
        handlePrevious()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      } else if (e.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage, filteredAndSortedImages])

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  const modalVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  }

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 25
      }
    },
    exit: { 
      scale: 0.8, 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  }

  return (
    <>
      <Helmet>
        <title>Gallery - Devendra Panday</title>
        <meta name="description" content="Explore our collection of film industry photographs including behind-the-scenes, film sets, events, and portraits." />
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header with Stats */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-accent-teal">
                Gallery
              </h1>
              <p className="text-text-secondary mt-2 flex items-center gap-2">
                <HiOutlinePhoto className="w-4 h-4" />
                Showing {filteredAndSortedImages.length} of {galleryImages.length} images
                {showLikedOnly && (
                  <span className="flex items-center gap-1 text-red-500">
                    <HiHeart className="w-4 h-4" /> {likedImages.length} liked
                  </span>
                )}
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex gap-2 mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-accent-teal text-bg-dark' 
                    : 'bg-bg-secondary text-text-secondary hover:bg-accent-teal/20'
                }`}
                title="Grid View"
              >
                <HiSquares2X2 className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-accent-teal text-bg-dark' 
                    : 'bg-bg-secondary text-text-secondary hover:bg-accent-teal/20'
                }`}
                title="List View"
              >
                <HiBars3 className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Search and Filter Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-bg-secondary/30 backdrop-blur-sm rounded-xl p-6 mb-8"
          >
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden w-full flex items-center justify-between p-3 bg-bg-dark rounded-lg mb-4"
            >
              <span className="flex items-center gap-2">
                <MdFilterList className="w-5 h-5" />
                Filters & Search
              </span>
              <motion.div
                animate={{ rotate: isFilterOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <BsSortDown className="w-5 h-5" />
              </motion.div>
            </button>

            {/* Filter Content - Responsive */}
            <AnimatePresence>
              {(isFilterOpen || window.innerWidth >= 768) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="grid md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search images, locations, photographers..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full px-4 py-2 pl-10 bg-bg-dark border border-text-secondary/20 rounded-lg focus:outline-none focus:border-accent-teal text-text-primary"
                        />
                        <HiMagnifyingGlass className="absolute left-3 top-2.5 w-5 h-5 text-text-secondary" />
                      </div>
                    </div>

                    {/* Sort Dropdown */}
                    <div>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full px-4 py-2 bg-bg-dark border border-text-secondary/20 rounded-lg focus:outline-none focus:border-accent-teal text-text-primary"
                      >
                        <option value="default">Default Order</option>
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="alphabetical">Alphabetical</option>
                      </select>
                    </div>

                    {/* Liked Filter Toggle */}
                    <div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowLikedOnly(!showLikedOnly)}
                        className={`w-full px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                          showLikedOnly 
                            ? 'bg-red-500/20 text-red-500 border border-red-500' 
                            : 'bg-bg-dark border border-text-secondary/20 text-text-secondary hover:border-red-500'
                        }`}
                      >
                        {showLikedOnly ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
                        {showLikedOnly ? 'Showing Liked' : 'Show Liked'}
                      </motion.button>
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <MdCategory className="w-5 h-5 text-text-secondary mr-2 self-center" />
                    {categories.map((category) => (
                      <motion.button
                        key={category}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                          activeCategory === category
                            ? 'bg-accent-teal text-bg-dark'
                            : 'bg-bg-dark text-text-secondary hover:bg-accent-teal/20'
                        }`}
                      >
                        {category}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Image Grid/List View with Animations */}
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key="grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredAndSortedImages.map((image) => (
                  <motion.div
                    key={image.id}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedImage(image)}
                    className="group cursor-pointer relative overflow-hidden rounded-lg aspect-square"
                  >
                    <motion.img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/50 to-transparent"
                    ></motion.div>
                    
                    {/* Like Button */}
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handleLike(image.id, e)}
                      className={`absolute top-3 right-3 p-2 rounded-full transition-all z-10 ${
                        likedImages.includes(image.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-black/50 text-white hover:bg-red-500'
                      }`}
                    >
                      {likedImages.includes(image.id) ? 
                        <HiHeart className="w-4 h-4" /> : 
                        <HiOutlineHeart className="w-4 h-4" />
                      }
                    </motion.button>

                    {/* Image Info Overlay */}
                    <motion.div 
                      initial={{ y: "100%" }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg-dark to-transparent"
                    >
                      <p className="text-white font-semibold">{image.title}</p>
                      <p className="text-text-secondary text-sm">{image.category}</p>
                      <p className="text-text-secondary text-xs mt-1 flex items-center gap-1">
                        <HiMapPin className="w-3 h-3" /> {image.location}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              // List View with Animations
              <motion.div
                key="list"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {filteredAndSortedImages.map((image) => (
                  <motion.div
                    key={image.id}
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                    onClick={() => setSelectedImage(image)}
                    className="group cursor-pointer bg-bg-secondary/30 rounded-lg overflow-hidden hover:bg-bg-secondary transition-colors"
                  >
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-48 h-32 md:h-auto overflow-hidden">
                        <motion.img
                          src={image.src}
                          alt={image.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <div className="flex-1 p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold text-white">{image.title}</h3>
                            <p className="text-text-secondary text-sm">{image.category}</p>
                            <p className="text-text-secondary text-xs mt-2">{image.description}</p>
                            <div className="flex flex-wrap gap-4 mt-3 text-xs text-text-secondary">
                              <span className="flex items-center gap-1">
                                <HiMapPin className="w-3 h-3" /> {image.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <HiCalendar className="w-3 h-3" /> {new Date(image.date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <HiCamera className="w-3 h-3" /> {image.photographer}
                              </span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => handleLike(image.id, e)}
                            className={`p-2 rounded-full transition-colors ${
                              likedImages.includes(image.id)
                                ? 'text-red-500'
                                : 'text-text-secondary hover:text-red-500'
                            }`}
                          >
                            {likedImages.includes(image.id) ? 
                              <HiHeart className="w-5 h-5" /> : 
                              <HiOutlineHeart className="w-5 h-5" />
                            }
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* No Results Message */}
          {filteredAndSortedImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                <HiOutlinePhoto className="w-20 h-20 mx-auto text-text-secondary mb-4" />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-2">No images found</h3>
              <p className="text-text-secondary">Try adjusting your filters or search query</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Enhanced Lightbox Modal with Responsive Layout */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              className="relative max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Navigation Arrows */}
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 255, 255, 0.2)" }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevious}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 md:p-3 rounded-full hover:bg-accent-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed z-10"
                disabled={filteredAndSortedImages.findIndex(img => img.id === selectedImage.id) === 0}
              >
                <HiChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 255, 255, 0.2)" }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 md:p-3 rounded-full hover:bg-accent-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed z-10"
                disabled={filteredAndSortedImages.findIndex(img => img.id === selectedImage.id) === filteredAndSortedImages.length - 1}
              >
                <HiChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </motion.button>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 md:top-4 md:right-4 text-white text-4xl hover:text-accent-teal transition-colors z-10"
              >
                <HiXMark className="w-8 h-8" />
              </motion.button>

              {/* Like Button in Modal */}
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation()
                  handleLike(selectedImage.id, e)
                }}
                className={`absolute top-2 left-2 md:top-4 md:left-4 p-2 md:p-3 rounded-full transition-colors z-10 ${
                  likedImages.includes(selectedImage.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-black/50 text-white hover:bg-red-500'
                }`}
              >
                {likedImages.includes(selectedImage.id) ? 
                  <HiHeart className="w-5 h-5 md:w-6 md:h-6" /> : 
                  <HiOutlineHeart className="w-5 h-5 md:w-6 md:h-6" />
                }
              </motion.button>

              {/* Responsive Content Layout */}
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 h-full max-h-[90vh] overflow-y-auto md:overflow-hidden">
                {/* Image Section - Top on Mobile, Left on Desktop */}
                <motion.div
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="w-full md:w-2/3"
                >
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="w-full h-auto max-h-[50vh] md:max-h-[80vh] object-contain rounded-lg"
                  />
                </motion.div>

                {/* Description Section - Bottom on Mobile, Right on Desktop */}
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-full md:w-1/3 bg-bg-secondary/30 backdrop-blur-sm rounded-lg p-4 md:p-6 md:h-[80vh] md:overflow-y-auto"
                >
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
                    {selectedImage.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Category Badge */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="inline-block px-3 py-1 bg-accent-teal/20 text-accent-teal rounded-full text-sm"
                    >
                      {selectedImage.category}
                    </motion.div>

                    {/* Description */}
                    <div>
                      <h4 className="text-sm font-semibold text-text-secondary mb-2">Description</h4>
                      <p className="text-white text-sm md:text-base leading-relaxed">
                        {selectedImage.description}
                      </p>
                    </div>

                    {/* Metadata */}
                    <div className="space-y-2">
                      <motion.div 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center gap-2 text-text-secondary"
                      >
                        <HiMapPin className="w-4 h-4 text-accent-teal" />
                        <span className="text-sm">{selectedImage.location}</span>
                      </motion.div>

                      <motion.div 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-2 text-text-secondary"
                      >
                        <HiCalendar className="w-4 h-4 text-accent-teal" />
                        <span className="text-sm">{new Date(selectedImage.date).toLocaleDateString()}</span>
                      </motion.div>

                      <motion.div 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex items-center gap-2 text-text-secondary"
                      >
                        <HiCamera className="w-4 h-4 text-accent-teal" />
                        <span className="text-sm">{selectedImage.photographer}</span>
                      </motion.div>
                    </div>

                    {/* Image Counter */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="mt-4 pt-4 border-t border-text-secondary/20"
                    >
                      <p className="text-xs text-text-secondary">
                        {filteredAndSortedImages.findIndex(img => img.id === selectedImage.id) + 1} / {filteredAndSortedImages.length}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Gallery