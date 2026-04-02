import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { chengyuList, allTags } from '../data/chengyu'
import { searchChengyu } from '../utils/search'
import { ChengyuCard } from '../components/ui/ChengyuCard'
import { SearchBar } from '../components/ui/SearchBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import type { Difficulty } from '../types'

const difficulties: { value: Difficulty | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
]

export function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [activeTags, setActiveTags] = useState<string[]>([])

  const query = searchParams.get('q') ?? ''

  const results = searchChengyu(chengyuList, query, difficulty, activeTags)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  function handleSearch(q: string) {
    setSearchParams(q ? { q } : {})
  }

  function toggleTag(tag: string) {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink mb-1 tracking-wide">Browse Chengyu</h1>
        <p className="font-sans text-sm text-brushgray">Chinese proverbs with stories, meanings, and examples</p>
      </div>

      <SearchBar defaultValue={query} onSearch={handleSearch} />

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        {/* Difficulty */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-sans text-xs text-brushgray font-medium uppercase tracking-wide">Difficulty:</span>
          {difficulties.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setDifficulty(value)}
              className={`font-sans text-xs px-3 py-1 rounded-full border transition-colors ${
                difficulty === value
                  ? 'bg-vermilion text-white border-vermilion'
                  : 'bg-parchment text-ink border-gold/30 hover:border-vermilion/40'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2 items-center">
        <span className="font-sans text-xs text-brushgray font-medium uppercase tracking-wide">Tags:</span>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`font-sans text-xs px-2 py-0.5 rounded border transition-colors ${
              activeTags.includes(tag)
                ? 'bg-ink text-rice border-ink'
                : 'bg-parchment text-brushgray border-gold/20 hover:border-ink/30'
            }`}
          >
            {tag}
          </button>
        ))}
        {activeTags.length > 0 && (
          <button
            onClick={() => setActiveTags([])}
            className="font-sans text-xs text-vermilion hover:text-deep-red ml-1"
          >
            Clear tags ×
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="font-sans text-xs text-brushgray mt-5 mb-4">
        {results.length} result{results.length !== 1 ? 's' : ''}
        {query && ` for "${query}"`}
      </p>

      {/* Grid */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((c) => (
            <ChengyuCard key={c.id} chengyu={c} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="font-serif text-5xl text-ink/20 block mb-4">无</span>
          <p className="font-sans text-brushgray">No results found.</p>
          <button
            onClick={() => { handleSearch(''); setDifficulty(''); setActiveTags([]) }}
            className="mt-4 font-sans text-sm text-vermilion hover:text-deep-red"
          >
            Clear all filters
          </button>
        </div>
      )}
    </PageWrapper>
  )
}
