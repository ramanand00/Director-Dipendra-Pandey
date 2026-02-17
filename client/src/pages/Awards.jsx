// src/pages/Awards.jsx
import { Helmet } from 'react-helmet-async'

const Awards = () => {
  const awards = [
    {
      ceremony: 'National Film Awards',
      category: 'Best Music Video Director',
      work: 'Timro Maya',
      result: 'Winner',
      year: '2023'
    },
    {
      ceremony: 'Music Video Festival',
      category: 'Best Cinematography',
      work: 'Mero Desh',
      result: 'Winner',
      year: '2022'
    },
    {
      ceremony: 'South Asian Film Awards',
      category: 'Best Director',
      work: 'Katha',
      result: 'Winner',
      year: '2022'
    },
    {
      ceremony: 'Nepal Music Awards',
      category: 'Best Video',
      work: 'Sarangi',
      result: 'Winner',
      year: '2021'
    },
    {
      ceremony: 'International Film Festival',
      category: 'Jury Award',
      work: 'Bato',
      result: 'Winner',
      year: '2020'
    },
    {
      ceremony: 'Image Awards',
      category: 'Lifetime Achievement',
      work: 'Contribution to Music Videos',
      result: 'Honored',
      year: '2019'
    },
    {
      ceremony: 'National Music Awards',
      category: 'Best Director',
      work: 'Laijaauna',
      result: 'Nominee',
      year: '2021'
    },
    {
      ceremony: 'Asia Pacific Film Festival',
      category: 'Best Film',
      work: 'Katha',
      result: 'Nominee',
      year: '2022'
    }
  ]

  const winners = awards.filter(award => award.result === 'Winner' || award.result === 'Honored')
  const nominations = awards.filter(award => award.result === 'Nominee')

  return (
    <>
      <Helmet>
        <title>Awards & Recognition - Devendra Panday</title>
      </Helmet>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-accent-teal">
            Awards & Recognition
          </h1>
          <p className="text-text-secondary text-xl mb-12">
            Celebrating excellence in filmmaking and music video direction
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-bg-secondary p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-accent-teal">25+</div>
              <div className="text-text-secondary">Total Awards</div>
            </div>
            <div className="bg-bg-secondary p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-accent-teal">18</div>
              <div className="text-text-secondary">National Wins</div>
            </div>
            <div className="bg-bg-secondary p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-accent-teal">7</div>
              <div className="text-text-secondary">International</div>
            </div>
            <div className="bg-bg-secondary p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-accent-teal">35+</div>
              <div className="text-text-secondary">Nominations</div>
            </div>
          </div>

          {/* Winners */}
          <section className="mb-16">
            <h2 className="text-3xl font-semibold mb-8 text-soft-highlight">Awards Won</h2>
            <div className="grid gap-6">
              {winners.map((award, index) => (
                <div key={index} className="bg-bg-secondary p-6 rounded-lg hover:transform hover:scale-[1.02] transition-all">
                  <div className="flex flex-wrap items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-accent-teal">{award.ceremony}</h3>
                      <p className="text-soft-highlight mb-2">{award.category}</p>
                      <p className="text-text-secondary">
                        Work: <span className="text-white">{award.work}</span>
                      </p>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <span className="inline-block px-4 py-2 bg-accent-teal text-bg-dark font-semibold rounded-full">
                        {award.result}
                      </span>
                      <p className="text-text-secondary mt-2">{award.year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Nominations */}
          <section>
            <h2 className="text-3xl font-semibold mb-8 text-soft-highlight">Nominations</h2>
            <div className="grid gap-6">
              {nominations.map((award, index) => (
                <div key={index} className="bg-bg-secondary p-6 rounded-lg">
                  <div className="flex flex-wrap items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-accent-teal">{award.ceremony}</h3>
                      <p className="text-soft-highlight mb-2">{award.category}</p>
                      <p className="text-text-secondary">
                        Work: <span className="text-white">{award.work}</span>
                      </p>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <span className="inline-block px-4 py-2 bg-bg-dark text-text-secondary font-semibold rounded-full border border-accent-teal">
                        {award.result}
                      </span>
                      <p className="text-text-secondary mt-2">{award.year}</p>
                    </div>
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

export default Awards