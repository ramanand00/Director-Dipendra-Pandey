// src/components/FeaturedWork.jsx
import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const FeaturedWork = () => {
  const [activeVideo, setActiveVideo] = useState(null)
  const sectionRef = useRef(null)
  
  const featuredVideos = [
    {
      id: 1,
      title: 'Timro Maya',
      artist: 'Sajjan Raj Vaidya',
      thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      year: '2023',
      views: '2.5M',
      awards: ['Best Music Video 2023']
    },
    {
      id: 2,
      title: 'Mero Desh',
      artist: '1974 AD',
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      year: '2022',
      views: '1.8M',
      awards: ['Best Cinematography']
    },
    {
      id: 3,
      title: 'Sarangi',
      artist: 'Bipul Chettri',
      thumbnail: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      year: '2021',
      views: '3.1M',
      awards: ['Viewers Choice Award']
    },
    {
      id: 4,
      title: 'Laijaauna',
      artist: 'Sabin Rai',
      thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      year: '2020',
      views: '2.2M',
      awards: ['Best Direction']
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent-teal rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-soft-highlight rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent-teal font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Featured <span className="text-accent-teal">Creations</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A selection of award-winning music videos that have captivated audiences worldwide
          </p>
        </div>

        {/* Featured Videos Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {featuredVideos.map((video, index) => (
            <div
              key={video.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer transform hover:scale-[1.02] transition-all duration-500"
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => setActiveVideo(video)}
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-0 group-hover:scale-100">
                  <div className="w-20 h-20 bg-accent-teal rounded-full flex items-center justify-center shadow-2xl hover:bg-soft-highlight transition-colors">
                    <span className="text-3xl ml-1">▶</span>
                  </div>
                </div>

                {/* Video Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-bg-dark to-transparent">
                  <h3 className="text-2xl font-bold text-white">{video.title}</h3>
                  <p className="text-soft-highlight">{video.artist}</p>
                  <div className="flex items-center gap-4 mt-2 text-text-secondary">
                    <span>{video.year}</span>
                    <span>•</span>
                    <span>{video.views} views</span>
                  </div>
                </div>
              </div>

              {/* Award Badge */}
              {video.awards && (
                <div className="absolute top-4 right-4 bg-accent-teal text-bg-dark px-3 py-1 rounded-full text-sm font-semibold transform -rotate-3 shadow-lg">
                  🏆 {video.awards[0]}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 text-accent-teal hover:text-soft-highlight transition-colors group"
          >
            <span>View All Videos</span>
            <span className="transform group-hover:translate-x-2 transition-transform">→</span>
          </Link>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent-teal transition-colors text-xl"
            >
              Close ✕
            </button>
            <div className="relative pb-[56.25%] h-0">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-4 text-white">
              <h3 className="text-2xl font-bold">{activeVideo.title}</h3>
              <p className="text-soft-highlight">{activeVideo.artist}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default FeaturedWork