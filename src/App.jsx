
import Card from './components/card'
import SearchInput from './components/searchinput'
import LoadingBar from './components/LoadingBar'
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { useAuth } from './hooks/useAuth'
import './App.css'

export default function App() {
  const { logout } = useAuth()
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:3001/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (err) {
      setError('Error al cargar usuarios')
      console.log(err)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  },[])

  const filtrarUsuarios = useCallback((query) => {
    setLoading(true)
    setTimeout(() => {
      const q = query.trim().toLowerCase()
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.apellidos, usuario.perfil, usuario.intereses, usuario.correo].some(campo =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setLoading(false)
    }, 800) // Reduced loading time for better UX
  }, [usuarios])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.08"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`
      }}></div>
      
      <div className="app-container relative z-10">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 w-full max-w-7xl">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5-5m2-4a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h1 className="app-title text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-violet-100">
              BUSCADOR DE USUARIOS
            </h1>
          </div>
          <button 
            onClick={logout} 
            className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </header>
        
        {/* Search Section */}
        <div className="search-wrapper mb-8">
          <SearchInput onSearch={filtrarUsuarios} />
        </div>
        
        {/* Stats Bar */}
        <div className="w-full max-w-7xl mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex justify-between items-center text-white">
              <span className="text-lg font-semibold">
                📊 Mostrando {filtrados.length} de {usuarios.length} usuarios
              </span>
              <div className="flex space-x-4 text-sm">
                <span className="bg-white/20 px-3 py-1 rounded-full">💼 Frontend: {filtrados.filter(u => u.perfil.includes('Frontend')).length}</span>
                <span className="bg-white/20 px-3 py-1 rounded-full">🔒 Seguridad: {filtrados.filter(u => u.perfil.includes('Seguridad')).length}</span>
                <span className="bg-white/20 px-3 py-1 rounded-full">🎨 UI/UX: {filtrados.filter(u => u.perfil.includes('UI/UX')).length}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="error-message bg-red-500/20 border border-red-400/50 text-red-100 px-6 py-4 rounded-2xl backdrop-blur-sm mb-6">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          </div>
        )}
        
        {/* Content */}
        {loading ? (
          <LoadingBar />
        ) : (
          <div className="cards-grid">
            {filtrados.map((usuario, index) => (
              <Card key={usuario.id} usuario={usuario} index={index} />
            ))}
          </div>
        )}
        
        {/* Empty State */}
        {!loading && filtrados.length === 0 && usuarios.length > 0 && (
          <div className="text-center py-16 text-white">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5-5m2-4a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold mb-2">No se encontraron usuarios</h3>
            <p className="text-white/70">Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}
