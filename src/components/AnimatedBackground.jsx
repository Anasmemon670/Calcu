import { useEffect, useRef } from 'react';

export function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    if (canvas.width === 0 || canvas.height === 0) {
      window.removeEventListener('resize', setCanvasSize);
      return;
    }

    const particles = [];

    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      const y = Math.random() * canvas.height;
      particles.push({
        x: Math.random() * canvas.width,
        y: y,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        offset: Math.random() * Math.PI * 2,
      });
    }

    let animationFrame;
    let time = 0;

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.005;

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y = particle.baseY + Math.sin(time * 2 + particle.offset) * 30;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;

        const progress = canvas.width > 0 ? (particle.x / canvas.width) : 0;
        const hue = 45 + (progress * 15);
        if (!isFinite(hue)) return;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 4
        );
        
        gradient.addColorStop(0, `hsla(${hue}, 80%, 65%, 0.8)`);
        gradient.addColorStop(0.5, `hsla(${hue}, 80%, 60%, 0.4)`);
        gradient.addColorStop(1, `hsla(${hue}, 80%, 55%, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2);
        ctx.fill();

        particles.forEach((otherParticle, otherIndex) => {
          if (index >= otherIndex) return;

          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            const avgProgress = canvas.width > 0 ? ((particle.x + otherParticle.x) / (2 * canvas.width)) : 0;
            const avgHue = 45 + (avgProgress * 15);
            const opacity = 0.12 * (1 - distance / 120);
            if (!isFinite(avgHue) || !isFinite(opacity)) return;
            
            ctx.strokeStyle = `hsla(${avgHue}, 90%, 65%, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Multi-layer animated gradient background - black/yellow theme */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0a00] via-transparent to-black animate-gradient-1" />
      <div className="absolute inset-0 bg-gradient-to-bl from-[#1a1500]/30 via-transparent to-black animate-gradient-2" />
      
      {/* Subtle radial gradients for depth */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-[#FFD400]/6 via-transparent to-transparent opacity-40" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-radial from-[#FFC700]/5 via-transparent to-transparent opacity-40" />
      
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-50"
      />
      <style>{`
        @keyframes gradient-1 {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.7;
          }
          50% { 
            transform: translate(30px, 30px) scale(1.05);
            opacity: 0.9;
          }
        }
        @keyframes gradient-2 {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.6;
          }
          50% { 
            transform: translate(-30px, -30px) scale(1.05);
            opacity: 0.8;
          }
        }
        .animate-gradient-1 {
          animation: gradient-1 25s ease-in-out infinite;
        }
        .animate-gradient-2 {
          animation: gradient-2 30s ease-in-out infinite reverse;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}


