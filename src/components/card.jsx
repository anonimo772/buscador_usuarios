import { useState } from 'react'
import Modal from './model'

// Función para obtener colores basados en el perfil
const getProfileColor = (perfil) => {
  const colors = {
    'Frontend': 'from-blue-500 to-cyan-400',
    'Seguridad': 'from-red-500 to-orange-500',
    'UI/UX': 'from-purple-500 to-pink-500',
    'Datos': 'from-green-500 to-emerald-400',
    'Scrum': 'from-indigo-500 to-purple-500',
    'QA': 'from-yellow-500 to-orange-400',
    'Administrador': 'from-gray-600 to-gray-800'
  }
  
  for (const [key, value] of Object.entries(colors)) {
    if (perfil.includes(key)) return value
  }
  return 'from-slate-500 to-slate-700'
}

// Función para obtener emoji basado en el perfil
const getProfileEmoji = (perfil) => {
  if (perfil.includes('Frontend')) return '💻'
  if (perfil.includes('Seguridad')) return '🔒'
  if (perfil.includes('UI/UX')) return '🎨'
  if (perfil.includes('Datos')) return '📊'
  if (perfil.includes('Scrum')) return '🚀'
  if (perfil.includes('QA')) return '🧪'
  if (perfil.includes('Administrador')) return '⚙️'
  return '👤'
}

export default function Card({usuario, index}) {
    const [showModal, setShowModal] = useState(false)
    const profileGradient = getProfileColor(usuario.perfil)
    const profileEmoji = getProfileEmoji(usuario.perfil)
    
    return (
        <>
            <div 
                className="group relative bg-white/95 backdrop-blur-sm shadow-xl rounded-3xl p-6 cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 border border-white/20"
                onClick={() => setShowModal(true)}
                style={{
                    animationDelay: `${index * 100}ms`
                }}
            >
                {/* Gradient overlay for hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-pink-400/10 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                
                {/* Profile badge */}
                <div className={`absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r ${profileGradient} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                    {profileEmoji}
                </div>
                
                <div className="relative z-10">
                    {/* Avatar with ring */}
                    <div className="relative mx-auto w-20 h-20 mb-4">
                        <div className={`absolute inset-0 bg-gradient-to-r ${profileGradient} rounded-full p-1 group-hover:animate-pulse`}>
                            <img 
                                className="w-full h-full rounded-full object-cover border-2 border-white" 
                                src={usuario.foto} 
                                alt={usuario.nombre}
                                loading="lazy"
                            />
                        </div>
                        {/* Online indicator */}
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-3 border-white flex items-center justify-center">
                            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    
                    {/* Name */}
                    <h3 className="text-center font-bold text-xl text-gray-800 mb-2 group-hover:text-purple-800 transition-colors duration-300">
                        {usuario.nombre} {usuario.apellidos}
                    </h3>
                    
                    {/* Profile badge */}
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${profileGradient} mx-auto mb-3 shadow-md`}>
                        <span className="mr-1">{profileEmoji}</span>
                        {usuario.perfil}
                    </div>
                    
                    {/* Interests */}
                    <div className="mb-3">
                        <div className="flex flex-wrap gap-1 justify-center">
                            {usuario.intereses.split(', ').map((interes, i) => (
                                <span 
                                    key={i} 
                                    className="px-2 py-1 text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full border border-purple-200"
                                >
                                    #{interes.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    {/* Email */}
                    <div className="flex items-center justify-center text-sm text-gray-600 group-hover:text-blue-600 transition-colors duration-300">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="truncate" title={usuario.correo}>
                            {usuario.correo}
                        </span>
                    </div>
                    
                    {/* Hover effect indicator */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                        <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </div>
                </div>
            </div>
            
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} usuario={usuario} />
        </>
    )
}
