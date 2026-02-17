// src/pages/Biography.jsx
import { Helmet } from 'react-helmet-async'

const Biography = () => {
  const timeline = [
    {
      year: '2003',
      title: 'Career Beginning',
      description: 'Started career in the entertainment industry as an assistant director'
    },
    {
      year: '2005',
      title: 'First Music Video',
      description: 'Directed first independent music video, receiving critical acclaim'
    },
    {
      year: '2010',
      title: 'First Feature Film',
      description: 'Debuted as film director with critically acclaimed feature'
    },
    {
      year: '2015',
      title: 'International Recognition',
      description: 'Work gained international attention at film festivals'
    },
    {
      year: '2020',
      title: '350+ Videos Milestone',
      description: 'Achieved milestone of directing over 350 music videos'
    },
    {
      year: '2024',
      title: 'Continuing Excellence',
      description: 'Currently working on multiple high-profile projects'
    }
  ]

  const education = [
    {
      degree: 'Master of Fine Arts in Film Direction',
      institution: 'National Film Institute',
      year: '2002-2004'
    },
    {
      degree: 'Bachelor of Arts in Media Studies',
      institution: 'Tribhuvan University',
      year: '1998-2002'
    }
  ]

  const memberships = [
    'Nepal Film Directors Society - Executive Member',
    'South Asian Film Association - Member',
    'Music Video Directors Guild - Founding Member'
  ]

  return (
    <>
      <Helmet>
        <title>Biography - Devendra Panday | Career Timeline</title>
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-accent-teal">
            Biography
          </h1>

          {/* Career Timeline */}
          <section className="mb-20">
            <h2 className="text-3xl font-semibold mb-8 text-soft-highlight">Career Timeline</h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-accent-teal"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div key={index} className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    <div className="flex-1 md:px-8">
                      <div className={`bg-bg-secondary p-6 rounded-lg ${
                        index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                      }`}>
                        <span className="text-accent-teal font-bold text-xl">{item.year}</span>
                        <h3 className="text-xl font-semibold mt-2 mb-3">{item.title}</h3>
                        <p className="text-text-secondary">{item.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent-teal rounded-full"></div>
                    <div className="flex-1 hidden md:block"></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education & Memberships */}
          <div className="grid md:grid-cols-2 gap-8">
            <section className="bg-bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Education</h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-medium mb-2">{edu.degree}</h3>
                    <p className="text-accent-teal">{edu.institution}</p>
                    <p className="text-text-secondary">{edu.year}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">Professional Memberships</h2>
              <ul className="space-y-4">
                {memberships.map((membership, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-accent-teal mr-3">•</span>
                    <span className="text-text-secondary">{membership}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

export default Biography