import { Calculator } from './components/Calculator.jsx';
import { AnimatedBackground } from './components/AnimatedBackground.jsx';
import { Toaster } from './components/ui/sonner.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Animated Particle Background */}
      <AnimatedBackground />

      {/* Glowing orbs for depth - yellow/neon theme */}
      <div className="fixed top-0 left-1/4 w-[700px] h-[700px] bg-[#FFD400]/8 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="fixed bottom-0 right-1/4 w-[800px] h-[800px] bg-[#FFD400]/10 rounded-full blur-[150px] pointer-events-none animate-pulse" style={{ animationDelay: '2s', animationDuration: '5s' }} />
      <div className="fixed top-1/2 right-1/3 w-[600px] h-[600px] bg-[#FFC700]/6 rounded-full blur-[130px] pointer-events-none animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }} />
      <div className="fixed bottom-1/3 left-1/2 w-[500px] h-[500px] bg-[#FFD400]/5 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '3.5s' }} />

      {/* Gradient overlay for extra depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#FFD400]/3 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-tl from-[#FFC700]/3 via-transparent to-black/20 pointer-events-none" />
      
      {/* Subtle noise texture */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        backgroundRepeat: 'repeat'
      }} />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        <Calculator />
      </div>

      {/* Light streaks - yellow/neon accents */}
      <div className="fixed top-0 left-0 w-px h-screen bg-gradient-to-b from-transparent via-[#FFD400]/15 to-transparent pointer-events-none" style={{ left: '12%' }} />
      <div className="fixed top-0 left-0 w-px h-screen bg-gradient-to-b from-transparent via-[#FFD400]/10 to-transparent pointer-events-none" style={{ left: '88%' }} />
      <div className="fixed top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FFD400]/12 to-transparent pointer-events-none" style={{ top: '25%' }} />
      
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#FFD400',
            border: '1px solid rgba(255, 212, 0, 0.3)',
            boxShadow: '0 0 20px rgba(255, 212, 0, 0.2)'
          }
        }}
      />
    </div>
  );
}


