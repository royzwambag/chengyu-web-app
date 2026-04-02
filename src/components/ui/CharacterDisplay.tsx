interface Props {
  characters: string
  size?: 'sm' | 'md' | 'lg' | 'hero'
}

const sizeConfig = {
  sm: { tile: 'w-12 h-12', text: 'text-2xl' },
  md: { tile: 'w-16 h-16', text: 'text-3xl' },
  lg: { tile: 'w-20 h-20', text: 'text-4xl' },
  hero: { tile: 'w-28 h-28 md:w-36 md:h-36', text: 'text-5xl md:text-6xl' },
}

export function CharacterDisplay({ characters, size = 'md' }: Props) {
  const { tile, text } = sizeConfig[size]
  return (
    <div className="flex gap-2 md:gap-3 justify-center flex-wrap">
      {characters.split('').map((char, i) => (
        <div
          key={i}
          className={`${tile} paper-grid relative flex items-center justify-center rounded border border-gold/30`}
        >
          {/* Corner dots */}
          <span className="absolute top-1 left-1 w-1 h-1 rounded-full bg-vermilion/30" />
          <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-vermilion/30" />
          <span className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-vermilion/30" />
          <span className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-vermilion/30" />
          <span className={`${text} font-serif font-bold text-ink leading-none`}>{char}</span>
        </div>
      ))}
    </div>
  )
}
