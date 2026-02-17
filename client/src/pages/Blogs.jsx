// src/pages/Blogs.jsx
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const Blogs = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Art of Music Video Direction',
      excerpt: 'Sharing insights from 20 years of directing music videos...',
      author: 'Devendra Panday',
      date: '2024-01-15',
      category: 'Direction Tips',
      readTime: '5 min read',
      image: '/api/placeholder/600/400'
    },
    {
      id: 2,
      title: 'Behind the Scenes: Timro Maya',
      excerpt: 'A detailed look at the making of the award-winning music video...',
      author: 'Devendra Panday',
      date: '2023-12-10',
      category: 'Behind the Scenes',
      readTime: '8 min read',
      image: '/api/placeholder/600/400'
    },
    {
      id: 3,
      title: 'Nepali Cinema: A New Wave',
      excerpt: 'Exploring the evolution of Nepali film industry in the digital age...',
      author: 'Devendra Panday',
      date: '2023-11-05',
      category: 'Film Industry',
      readTime: '6 min read',
      image: '/api/placeholder/600/400'
    },
    {
      id: 4,
      title: 'Working with Artists: A Director\'s Guide',
      excerpt: 'Tips and techniques for getting the best performances from musicians...',
      author: 'Devendra Panday',
      date: '2023-10-20',
      category: 'Directing',
      readTime: '7 min read',
      image: '/api/placeholder/600/400'
    },
    {
      id: 5,
      title: 'The Future of Music Videos',
      excerpt: 'Predictions and trends shaping the music video industry...',
      author: 'Devendra Panday',
      date: '2023-09-18',
      category: 'Industry Trends',
      readTime: '4 min read',
      image: '/api/placeholder/600/400'
    }
  ]

  const categories = ['All', 'Direction Tips', 'Behind the Scenes', 'Film Industry', 'Industry Trends']

  return (
    <>
      <Helmet>
        <title>Blogs & News - Devendra Panday</title>
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-accent-teal">
            Blogs & News
          </h1>
          <p className="text-text-secondary text-xl mb-12">
            Insights, stories, and updates from the world of filmmaking
          </p>

          {/* Categories */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 bg-bg-secondary text-text-secondary rounded-full hover:bg-accent-teal/20 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-bg-secondary rounded-lg overflow-hidden hover:transform hover:scale-[1.02] transition-all">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                      <span className="bg-accent-teal/20 text-accent-teal px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-2xl font-semibold mb-3 hover:text-accent-teal transition-colors">
                      <Link to={`/blogs/${post.id}`}>{post.title}</Link>
                    </h2>
                    <p className="text-text-secondary mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-soft-highlight">By {post.author}</span>
                      <Link 
                        to={`/blogs/${post.id}`}
                        className="text-accent-teal hover:text-soft-highlight transition-colors"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="mt-20 bg-bg-secondary p-8 rounded-lg text-center">
            <h2 className="text-2xl font-semibold mb-4 text-soft-highlight">
              Subscribe for Updates
            </h2>
            <p className="text-text-secondary mb-6">
              Get the latest news and articles delivered to your inbox
            </p>
            <form className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 bg-bg-dark text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-teal"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-accent-teal text-bg-dark font-semibold rounded-lg hover:bg-soft-highlight transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Blogs