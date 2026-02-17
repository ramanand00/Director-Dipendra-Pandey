// src/pages/Experience.jsx
import { Helmet } from 'react-helmet-async'

const Experience = () => {
  const works = [
    {
      category: 'Music Videos',
      items: [
        { title: 'Timro Maya', role: 'Director', artists: 'Sajjan Raj Vaidya', year: '2023' },
        { title: 'Mero Desh', role: 'Director', artists: '1974 AD', year: '2022' },
        { title: 'Laijaauna', role: 'Director', artists: 'Sabin Rai', year: '2021' },
        { title: 'Sarangi', role: 'Director', artists: 'Bipul Chettri', year: '2020' },
      ]
    },
    {
      category: 'Films',
      items: [
        { title: 'Katha', role: 'Director', artists: 'N/A', year: '2022' },
        { title: 'Bato', role: 'Director', artists: 'N/A', year: '2019' },
        { title: 'Safar', role: 'Director', artists: 'N/A', year: '2015' },
      ]
    }
  ]

  const judgesWorkshops = [
    {
      event: 'International Film Festival Jury',
      role: 'Jury Member',
      year: '2023',
      location: 'Kathmandu'
    },
    {
      event: 'Music Video Direction Workshop',
      role: 'Lead Instructor',
      year: '2022',
      location: 'Lalitpur'
    },
    {
      event: 'Young Filmmakers Program',
      role: 'Mentor',
      year: '2021',
      location: 'Pokhara'
    },
    {
      event: 'South Asian Film Awards',
      role: 'Judge',
      year: '2020',
      location: 'Delhi'
    }
  ]

  return (
    <>
      <Helmet>
        <title>Experience & Works - Devendra Panday</title>
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-12 text-accent-teal">
            Experience & Works
          </h1>

          {/* Music Videos and Films */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {works.map((category, idx) => (
              <div key={idx} className="bg-bg-secondary p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-soft-highlight">{category.category}</h2>
                <div className="space-y-4">
                  {category.items.map((item, index) => (
                    <div key={index} className="border-b border-accent-teal/20 pb-4 last:border-0">
                      <h3 className="text-xl font-medium mb-2">{item.title}</h3>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="text-text-secondary">Role:</span>
                          <span className="ml-2 text-accent-teal">{item.role}</span>
                        </div>
                        {item.artists !== 'N/A' && (
                          <div>
                            <span className="text-text-secondary">Artists:</span>
                            <span className="ml-2 text-accent-teal">{item.artists}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-text-secondary">Year:</span>
                          <span className="ml-2 text-accent-teal">{item.year}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Judges & Workshops */}
          <section className="bg-bg-secondary p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-8 text-soft-highlight">Judges & Workshops</h2>
            <div className="grid gap-6">
              {judgesWorkshops.map((item, index) => (
                <div key={index} className="flex flex-wrap items-center justify-between border-b border-accent-teal/20 pb-4 last:border-0">
                  <div>
                    <h3 className="text-xl font-medium">{item.event}</h3>
                    <p className="text-accent-teal">{item.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-text-secondary">{item.year}</p>
                    <p className="text-text-secondary">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default Experience