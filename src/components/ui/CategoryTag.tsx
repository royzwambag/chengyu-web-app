export function CategoryTag({ tag }: { tag: string }) {
  return (
    <span className="inline-block text-xs font-sans px-2 py-0.5 rounded bg-ink/5 text-brushgray border border-ink/10 hover:bg-ink/10 transition-colors">
      {tag}
    </span>
  )
}
