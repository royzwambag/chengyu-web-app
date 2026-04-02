import { useFavorites } from '../../context/FavoritesContext'

interface Props {
  id: number
  className?: string
}

export function StarButton({ id, className = '' }: Props) {
  const { isFavorite, toggle } = useFavorites()
  const starred = isFavorite(id)

  return (
    <button
      onClick={(e) => { e.stopPropagation(); toggle(id) }}
      aria-label={starred ? 'Remove from favorites' : 'Add to favorites'}
      className={`transition-colors ${starred ? 'text-gold' : 'text-brushgray/30 hover:text-gold/70'} ${className}`}
    >
      <svg
        className="w-5 h-5"
        fill={starred ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
        />
      </svg>
    </button>
  )
}
