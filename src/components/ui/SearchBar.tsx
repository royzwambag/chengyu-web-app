import { useState, type FormEvent } from 'react'

interface Props {
  defaultValue?: string
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchBar({ defaultValue = '', onSearch, placeholder = 'Search by character, pinyin, or meaning…' }: Props) {
  const [value, setValue] = useState(defaultValue)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl mx-auto">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 px-4 py-3 bg-white/80 border border-gold/40 rounded-l-md text-ink font-sans text-sm placeholder:text-brushgray/60 focus:outline-none focus:border-vermilion/60 focus:ring-1 focus:ring-vermilion/30"
      />
      <button
        type="submit"
        className="px-5 py-3 bg-vermilion text-white font-sans text-sm font-medium rounded-r-md hover:bg-deep-red transition-colors"
        aria-label="Search"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </form>
  )
}
