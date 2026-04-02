import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { chengyuList } from '../data/chengyu'
import { CharacterDisplay } from '../components/ui/CharacterDisplay'
import { ChengyuCard } from '../components/ui/ChengyuCard'
import { SearchBar } from '../components/ui/SearchBar'
import { DifficultyBadge } from '../components/ui/DifficultyBadge'
import { StarButton } from '../components/ui/StarButton'
import { InkDivider } from '../components/ui/InkDivider'
import { PageWrapper } from '../components/layout/PageWrapper'

function randomChengyu() {
  return chengyuList[Math.floor(Math.random() * chengyuList.length)]
}

export function HomePage() {
  const [featured0, setFeatured0] = useState(randomChengyu)
  const navigate = useNavigate()

  function refresh() {
    setFeatured0(randomChengyu())
  }

  const daily = featured0
  const featured = chengyuList.filter((c) => c.id !== daily.id).slice(0, 3)

  function handleSearch(q: string) {
    navigate(`/browse?q=${encodeURIComponent(q)}`)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-parchment/80 to-rice border-b border-gold/20">
<div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-vermilion/70">
              Featured Chengyu
            </p>
            <button
              onClick={refresh}
              title="Shuffle"
              className="text-brushgray/50 hover:text-vermilion transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>

          <CharacterDisplay characters={daily.characters} size="hero" />

          <p className="font-sans text-sm text-brushgray mt-4 tracking-widest">{daily.pinyin}</p>
          {daily.literal && <p className="font-sans text-xs text-brushgray/70 italic mt-1">{daily.literal}</p>}

          <p className="font-sans text-base text-ink/80 max-w-lg mx-auto mt-5 leading-relaxed">
            {daily.meaning}
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <DifficultyBadge difficulty={daily.difficulty} />
            {daily.tags.slice(0, 2).map((t) => (
              <span key={t} className="font-sans text-xs text-brushgray/70">#{t}</span>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => navigate(`/detail/${daily.id}`)}
              className="px-8 py-3 bg-vermilion text-white font-sans font-medium text-sm rounded-md hover:bg-deep-red transition-colors shadow-sm"
            >
              Read the Story →
            </button>
            <StarButton id={daily.id} className="p-3" />
          </div>
        </div>
      </section>

      <PageWrapper>
        {/* Search */}
        <section className="py-10">
          <h2 className="font-display text-center text-lg font-semibold text-ink mb-6 tracking-wide">
            Explore Chengyu
          </h2>
          <SearchBar onSearch={handleSearch} />
          <p className="text-center font-sans text-xs text-brushgray mt-3">
            Search by Chinese characters, pinyin, or English meaning
          </p>
        </section>

        <InkDivider className="mb-10" />

        {/* Featured */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-base font-semibold text-ink tracking-wide">Featured Proverbs</h2>
            <button
              onClick={() => navigate('/browse')}
              className="font-sans text-xs text-vermilion hover:text-deep-red transition-colors brush-link"
            >
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {featured.map((c) => (
              <ChengyuCard key={c.id} chengyu={c} />
            ))}
          </div>
        </section>

        <InkDivider className="my-12" />

        {/* Quiz CTA */}
        <section className="text-center py-8 bg-parchment/60 rounded-xl border border-gold/20 px-6">
          <span className="font-serif text-4xl text-ink block mb-3">测验</span>
          <h2 className="font-display text-lg font-semibold text-ink mb-2">Test Your Knowledge</h2>
          <p className="font-sans text-sm text-brushgray max-w-sm mx-auto mb-6">
            Can you match each chengyu to its meaning? 10 questions, multiple choice.
          </p>
          <button
            onClick={() => navigate('/quiz')}
            className="px-8 py-3 bg-ink text-rice font-sans font-medium text-sm rounded-md hover:bg-ink/80 transition-colors"
          >
            Start Quiz
          </button>
        </section>
      </PageWrapper>
    </>
  )
}
