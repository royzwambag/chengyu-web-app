import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { chengyuList } from '../data/chengyu'
import { ChengyuCard } from '../components/ui/ChengyuCard'
import { PageWrapper } from '../components/layout/PageWrapper'

export function FavoritesPage() {
  const { favorites } = useFavorites()
  const saved = chengyuList.filter((c) => favorites.includes(c.id))

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink mb-1 tracking-wide">Favorites</h1>
        <p className="font-sans text-sm text-brushgray">
          {saved.length > 0 ? `${saved.length} saved proverb${saved.length !== 1 ? 's' : ''}` : 'No favorites yet'}
        </p>
      </div>

      {saved.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {saved.map((c) => (
            <ChengyuCard key={c.id} chengyu={c} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <span className="font-serif text-6xl text-ink/10 block mb-4">★</span>
          <p className="font-sans text-brushgray mb-2">Star any chengyu to save it here.</p>
          <Link to="/browse" className="font-sans text-sm text-vermilion hover:text-deep-red">
            Browse all →
          </Link>
        </div>
      )}
    </PageWrapper>
  )
}
