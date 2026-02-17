// src/pages/BlogPost.jsx (New Page)
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const BlogPost = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [relatedPosts, setRelatedPosts] = useState([])

  useEffect(() => {
    // Simulate fetching blog post
    const fetchPost = () => {
      const post = {
        id: parseInt(id),
        title: 'The Art of Music Video Direction',
        content: `
          <p>After directing over 350 music videos, I've learned that each project is a unique journey. The key to creating memorable music videos lies in understanding not just the music, but the soul behind it.</p>
          
          <h2>Finding the Visual Rhythm</h2>
          <p>Music has its own rhythm, and as a director, my job is to find the visual equivalent. It's about translating emotions, beats, and melodies into images that resonate with viewers. When I first hear a track, I close my eyes and let the visuals come to me naturally.</p>
          
          <h2>Collaboration is Key</h2>
          <p>Working with artists requires trust and open communication. I believe in creating a safe space where musicians can express their vision while I bring my expertise to the table. The best results come from true collaboration.</p>
          
          <h2>Technical Excellence</h2>
          <p>While creativity is crucial, technical precision cannot be overlooked. From lighting to camera movement, every technical choice serves the story we're trying to tell. I've spent years mastering the craft, but I'm still learning with every project.</p>
          
          <h2>The Future of Music Videos</h2>
          <p>With changing consumption patterns and new platforms emerging, music videos continue to evolve. Virtual reality, interactive content, and innovative formats are opening new possibilities for visual storytelling.</p>
        `,
        author: 'Devendra Panday',
        date: '2024-01-15',
        category: 'Direction Tips',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80',
        tags: ['Direction', 'Music Videos', 'Filmmaking']
      }
      setPost(post)
    }

    // Simulate fetching related posts
    const fetchRelated = () => {
      const related = [
        {
          id: 2,
          title: 'Behind the Scenes: Timro Maya',
          excerpt: 'A detailed look at the making of the award-winning music video...',
          image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 3,
          title: 'Working with Artists: A Director\'s Guide',
          excerpt: 'Tips for getting the best performances from musicians...',
          image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 4,
          title: 'The Future of Music Videos',
          excerpt: 'Predictions and trends shaping the industry...',
          image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80'
        }
      ]
      setRelatedPosts(related)
    }

    fetchPost()
    fetchRelated()
  }, [id])

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-accent-teal border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Devendra Panday</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
      </Helmet>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-20"
      >
        {/* Hero Image */}
        <div className="relative h-[60vh] rounded-2xl overflow-hidden mb-12">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent"></div>
          
          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-12">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 text-text-secondary mb-4">
                <span className="bg-accent-teal/20 text-accent-teal px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {post.title}
              </h1>
              <p className="text-xl text-soft-highlight">By {post.author}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto">
          <div 
            className="prose prose-lg prose-invert prose-headings:text-soft-highlight prose-a:text-accent-teal"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-accent-teal/20">
            <h3 className="text-lg font-semibold mb-4 text-soft-highlight">Tags</h3>
            <div className="flex flex-wrap gap-3">
              {post.tags.map(tag => (
                <Link
                  key={tag}
                  to={`/blogs/tag/${tag.toLowerCase()}`}
                  className="px-4 py-2 bg-bg-secondary text-text-secondary rounded-full hover:bg-accent-teal hover:text-bg-dark transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Share Buttons */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 text-soft-highlight">Share this article</h3>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'LinkedIn'].map(platform => (
                <button
                  key={platform}
                  className="px-4 py-2 bg-bg-secondary text-text-secondary rounded-lg hover:bg-accent-teal hover:text-bg-dark transition-colors"
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Related <span className="text-accent-teal">Articles</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map(related => (
              <Link
                key={related.id}
                to={`/blogs/${related.id}`}
                className="group"
              >
                <div className="bg-bg-secondary rounded-lg overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-teal transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-text-secondary text-sm">{related.excerpt}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.article>
    </>
  )
}

export default BlogPost