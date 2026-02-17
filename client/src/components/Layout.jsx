// src/components/Layout.jsx
import { Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children }) => {
  const location = useLocation()
  
  return (
    <>
      <Helmet>
        <title>Devendra Panday - Music Video & Film Director</title>
        <meta name="description" content="Official portfolio of Devendra Panday, acclaimed Music Video & Film Director with 20+ years of experience and 350+ music videos." />
        <meta name="keywords" content="Devendra Panday, film director, music video director, Nepali director, filmmaker" />
        <meta property="og:title" content="Devendra Panday - Music Video & Film Director" />
        <meta property="og:description" content="Explore the portfolio of award-winning director Devendra Panday" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://devendrapanday.vercel.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={`https://devendrapanday.vercel.app${location.pathname}`} />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-bg-dark">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}

export default Layout