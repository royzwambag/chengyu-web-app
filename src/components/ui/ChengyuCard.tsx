import { useNavigate } from 'react-router-dom'
import type { Chengyu } from '../../types'
import { DifficultyBadge } from './DifficultyBadge'
import { CategoryTag } from './CategoryTag'
import { StarButton } from './StarButton'

export function ChengyuCard({ chengyu }: { chengyu: Chengyu }) {
  const navigate = useNavigate()

  return (
    <article
      onClick={() => navigate(`/detail/${chengyu.id}`)}
      className="cursor-pointer bg-parchment border-l-4 border-vermilion rounded-r-lg rounded-bl-lg p-5 card-lift shadow-sm hover:shadow-md hover:border-gold group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="font-serif font-bold text-3xl text-ink leading-none group-hover:text-vermilion transition-colors">
          {chengyu.characters}
        </span>
        <div className="flex items-center gap-2">
          <StarButton id={chengyu.id} />
          <DifficultyBadge difficulty={chengyu.difficulty} />
        </div>
      </div>
      <p className="font-sans text-xs text-brushgray mb-2 tracking-wide">{chengyu.pinyin}</p>
      <p className="font-sans text-sm text-ink/80 line-clamp-2 leading-relaxed mb-3">
        {chengyu.meaning}
      </p>
      <div className="flex flex-wrap gap-1">
        {chengyu.tags.slice(0, 3).map((tag) => (
          <CategoryTag key={tag} tag={tag} />
        ))}
      </div>
    </article>
  )
}
