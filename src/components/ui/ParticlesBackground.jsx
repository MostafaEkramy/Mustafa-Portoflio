import { useEffect, useRef } from 'react';
import './ParticlesBackground.css';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleResize = () => {
      resize();
      createParticles();
    };

    const colors = [
      'rgba(0, 201, 167, 0.85)',  // Vibrant Cyan
      'rgba(0, 169, 143, 0.75)',  // Deep Teal Accent
      'rgba(56, 189, 248, 0.80)', // Electric Blue
      'rgba(167, 243, 208, 0.70)', // Mint Glow
      'rgba(255, 255, 255, 0.90)', // Bright Star White
    ];

    const createParticles = () => {
      particles = [];
      // Rich density starfield count based on screen area
      const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 6000), 140);

      for (let i = 0; i < count; i++) {
        const radius = Math.random() < 0.8 
          ? Math.random() * 1.2 + 0.6 
          : Math.random() * 1.8 + 1.2; // Visible glowing star size

        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -Math.random() * 0.20 - 0.05, // Upward space float
          radius,
          baseOpacity: Math.random() * 0.35 + 0.25, // Bright, visible base opacity
          opacity: 0.4,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          twinklePhase: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          isGlowing: radius > 1.6,
        });
      }
    };

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;

      // Smooth mouse target tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Draw constellation connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const lineOpacity = (1 - dist / 110) * 0.18;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(0, 201, 167, ' + lineOpacity + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around canvas edges smoothly
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Calculate twinkling pulse
        const twinkle = Math.sin(time * p.twinkleSpeed + p.twinklePhase) * 0.20;
        p.opacity = Math.min(0.85, Math.max(0.20, p.baseOpacity + twinkle));

        // Distance to cursor for ambient interaction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let extraScale = 1;
        let extraOpacity = 0;

        if (dist < 140) {
          const factor = 1 - dist / 140;
          extraScale = 1 + factor * 0.8;
          extraOpacity = factor * 0.35;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * extraScale, 0, Math.PI * 2);

        ctx.globalAlpha = Math.min(0.88, p.opacity + extraOpacity);
        ctx.fillStyle = p.color;

        // Shadow glow for stars
        if (p.isGlowing || extraScale > 1.2) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.radius * 3.5;
        }

        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />;
}
