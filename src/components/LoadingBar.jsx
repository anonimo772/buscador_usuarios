// src/components/LoadingBar.jsx
export default function LoadingBar() {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6">
      {/* Loading Spinner with Gradient */}
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-20 h-20 border-4 border-white/30 rounded-full animate-spin">
          <div className="absolute inset-0 border-4 border-transparent border-t-pink-400 border-r-purple-400 rounded-full animate-spin" style={{ animationDuration: '1s' }}></div>
        </div>
        
        {/* Inner Ring */}
        <div className="absolute inset-4 w-12 h-12 border-3 border-white/20 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}>
          <div className="absolute inset-0 border-3 border-transparent border-l-cyan-400 border-b-blue-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
        </div>
        
        {/* Center Dot */}
        <div className="absolute inset-1/2 w-3 h-3 -ml-1.5 -mt-1.5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-pulse"></div>
      </div>
      
      {/* Loading Text with Animation */}
      <div className="text-center space-y-2">
        <p className="text-white text-lg font-semibold animate-pulse">
          Buscando usuarios...
        </p>
        
        {/* Progress Dots */}
        <div className="flex justify-center space-x-1">
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
      
      {/* Floating Elements for Visual Appeal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-4 h-4 bg-pink-400/30 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-20 right-16 w-3 h-3 bg-purple-400/30 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-16 left-20 w-2 h-2 bg-cyan-400/30 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-10 right-10 w-5 h-5 bg-blue-400/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
}
