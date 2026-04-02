import { useParams, useNavigate, Link } from 'react-router-dom'
import { chengyuList } from '../data/chengyu'
import { CharacterDisplay } from '../components/ui/CharacterDisplay'
import { DifficultyBadge } from '../components/ui/DifficultyBadge'
import { CategoryTag } from '../components/ui/CategoryTag'
import { ChengyuCard } from '../components/ui/ChengyuCard'
import { InkDivider } from '../components/ui/InkDivider'
import { StarButton } from '../components/ui/StarButton'
import { PageWrapper } from '../components/layout/PageWrapper'

export function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const index = Number(id)
  const chengyu = chengyuList[index]

  if (!chengyu) {
    return (
      <PageWrapper>
        <div className="text-center py-20">
          <p className="font-sans text-brushgray">Proverb not found.</p>
          <Link to="/browse" className="mt-4 inline-block font-sans text-sm text-vermilion">
            ← Back to Browse
          </Link>
        </div>
      </PageWrapper>
    )
  }

  const related = chengyuList
    .filter((c) => c.id !== chengyu.id && c.tags.some((t) => chengyu.tags.includes(t)))
    .slice(0, 3)

  const prev = chengyuList[index - 1]
  const next = chengyuList[index + 1]

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <nav className="font-sans text-xs text-brushgray mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-ink transition-colors">Home</Link>
        <span>/</span>
        <Link to="/browse" className="hover:text-ink transition-colors">Browse</Link>
        <span>/</span>
        <span className="text-ink font-serif">{chengyu.characters}</span>
        <StarButton id={chengyu.id} className="ml-auto" />
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Left: Character display */}
        <div className="lg:col-span-2 flex flex-col items-center lg:items-start gap-4">
          <CharacterDisplay characters={chengyu.characters} size="lg" />
          <div className="text-center lg:text-left">
            <p className="font-sans text-sm text-brushgray tracking-widest">{chengyu.pinyin}</p>
            {chengyu.literal && <p className="font-sans text-xs text-brushgray/60 italic mt-1">"{chengyu.literal}"</p>}
          </div>
          <DifficultyBadge difficulty={chengyu.difficulty} />
          <div className="flex flex-wrap gap-1 justify-center lg:justify-start">
            {chengyu.tags.map((tag) => (
              <CategoryTag key={tag} tag={tag} />
            ))}
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Meaning */}
          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-vermilion mb-3">
              Meaning
            </h2>
            <p className="font-sans text-base text-ink leading-relaxed">{chengyu.meaning}</p>
          </section>

          {chengyu.story && (
            <>
              <InkDivider />
              <section>
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-vermilion mb-3">
                  Story & Origin
                </h2>
                <p className="font-sans text-sm text-ink/80 leading-loose">{chengyu.story}</p>
              </section>
            </>
          )}

          {chengyu.example && (
            <>
              <InkDivider />
              <section>
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-vermilion mb-3">
                  Example
                </h2>
                <blockquote className="border-l-2 border-gold/50 pl-4">
                  <p className="font-serif text-base text-ink">{chengyu.example.chinese}</p>
                  <p className="font-sans text-sm text-brushgray mt-1 italic">{chengyu.example.english}</p>
                </blockquote>
              </section>
            </>
          )}
        </div>
      </div>

      {/* Prev / Next */}
      <div className="flex justify-between mt-12 gap-4">
        {prev ? (
          <button
            onClick={() => navigate(`/detail/${prev.id}`)}
            className="flex items-center gap-2 font-sans text-sm text-brushgray hover:text-ink transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-serif">{prev.characters}</span>
          </button>
        ) : <div />}
        {next ? (
          <button
            onClick={() => navigate(`/detail/${next.id}`)}
            className="flex items-center gap-2 font-sans text-sm text-brushgray hover:text-ink transition-colors group"
          >
            <span className="font-serif">{next.characters}</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        ) : <div />}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <InkDivider className="mb-8" />
          <h2 className="font-display text-sm font-semibold text-ink mb-5 tracking-wide">Related Proverbs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {related.map((c) => (
              <ChengyuCard key={c.id} chengyu={c} />
            ))}
          </div>
        </section>
      )}
    </PageWrapper>
  )
}
