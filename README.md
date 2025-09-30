# 🔍 Buscador de Usuarios Reactivo

Una aplicación web moderna para buscar y filtrar usuarios con una interfaz elegante y responsiva.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Vite](https://img.shields.io/badge/Vite-7.1.7-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-blue)
![Styled Components](https://img.shields.io/badge/Styled_Components-6.1.19-pink)

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz con gradientes y efectos glassmorphism
- 🔍 **Búsqueda en Tiempo Real**: Filtrado instantáneo con debounce
- 📊 **Estadísticas Dinámicas**: Contadores por tipo de perfil profesional
- 🎯 **Filtros Avanzados**: Búsqueda por nombre, perfil, intereses y correo
- 📱 **Totalmente Responsivo**: Adaptado para móviles, tablets y desktop
- ⚡ **Rendimiento Optimizado**: Carga rápida y animaciones suaves
- 🛡️ **Autenticación**: Sistema de login incluido

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 19.1.1 + Vite 7.1.7
- **Estilos**: TailwindCSS + Styled Components
- **Estado**: Hooks de React (useState, useEffect, useCallback)
- **API**: JSON Server para desarrollo
- **Herramientas**: ESLint, PostCSS, Autoprefixer

## 📋 Prerrequisitos

- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/anonimo772/buscador_usuarios.git
cd buscador_usuarios
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
# Terminal 1: Servidor API
npm run api

# Terminal 2: Servidor Frontend
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
buscador-reactivo-flash/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/         # Componentes React
│   │   ├── Card.jsx       # Tarjeta de usuario
│   │   ├── SearchInput.jsx # Input de búsqueda
│   │   ├── LoadingBar.jsx # Spinner de carga
│   │   └── Modal.jsx      # Modal de detalles
│   ├── context/           # Context API
│   ├── hooks/             # Custom hooks
│   ├── pages/             # Páginas de la aplicación
│   ├── App.jsx            # Componente principal
│   └── main.jsx           # Punto de entrada
├── db.json                # Base de datos JSON
└── package.json           # Configuración del proyecto
```

## 🎮 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run api` - Inicia el servidor JSON en puerto 3001
- `npm run lint` - Ejecuta ESLint

## 🌟 Características Destacadas

### Búsqueda Inteligente
- Filtrado en tiempo real por múltiples campos
- Debounce para optimizar rendimiento
- Búsqueda insensible a mayúsculas/minúsculas

### Diseño Responsive
- Grid adaptativo para diferentes tamaños de pantalla
- Animaciones suaves y transiciones
- Efectos hover interactivos

### Base de Datos
- 25+ usuarios con información real
- Perfiles profesionales diversos
- Imágenes de alta calidad

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👨‍💻 Autor

- **anonimo772** - [GitHub](https://github.com/anonimo772)

## 🙏 Agradecimientos

- React Team por el framework
- Tailwind CSS por los estilos utilitarios
- Unsplash por las imágenes de usuarios
- Vite por la herramienta de desarrollo

---

⭐ ¡Si te gusta este proyecto, no olvides darle una estrella!

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
