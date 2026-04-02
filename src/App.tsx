import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import { NavBar } from './components/layout/NavBar'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { BrowsePage } from './pages/BrowsePage'
import { DetailPage } from './pages/DetailPage'
import { QuizPage } from './pages/QuizPage'
import { FavoritesPage } from './pages/FavoritesPage'

export default function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <div className="min-h-screen flex flex-col">
          <NavBar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/browse" element={<BrowsePage />} />
              <Route path="/detail/:id" element={<DetailPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </FavoritesProvider>
    </BrowserRouter>
  )
}
