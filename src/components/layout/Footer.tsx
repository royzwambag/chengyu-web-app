import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-gold/20 mt-16 py-8 bg-parchment/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-serif font-black text-xl text-vermilion">成語</span>
          <span className="font-sans text-xs text-brushgray">· Chinese Proverbs</span>
        </div>
        <nav className="flex gap-6 font-sans text-xs text-brushgray">
          <Link to="/" className="hover:text-ink transition-colors">Home</Link>
          <Link to="/browse" className="hover:text-ink transition-colors">Browse</Link>
          <Link to="/quiz" className="hover:text-ink transition-colors">Quiz</Link>
        </nav>
        <p className="font-sans text-xs text-brushgray/60">wisdom through the ages</p>
      </div>
    </footer>
  )
}
