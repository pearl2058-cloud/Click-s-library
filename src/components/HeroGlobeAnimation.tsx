import React, { useEffect, useRef } from 'react';

export const HeroGlobeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles / Globe nodes
    const numGlobeDots = 180;
    const globeDots: { theta: number; phi: number; size: number }[] = [];
    for (let i = 0; i < numGlobeDots; i++) {
      globeDots.push({
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(Math.random() * 2 - 1),
        size: Math.random() * 1.8 + 0.6,
      });
    }

    // Floating background particles
    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    // Connection arcs
    const connections = [
      { startX: 0.2, startY: 0.6, endX: 0.5, endY: 0.4, progress: 0, speed: 0.008 },
      { startX: 0.8, startY: 0.65, endX: 0.5, endY: 0.4, progress: 0.3, speed: 0.006 },
      { startX: 0.3, startY: 0.3, endX: 0.5, endY: 0.4, progress: 0.6, speed: 0.01 },
      { startX: 0.7, startY: 0.35, endX: 0.5, endY: 0.4, progress: 0.2, speed: 0.007 },
      { startX: 0.15, startY: 0.75, endX: 0.3, endY: 0.3, progress: 0.4, speed: 0.009 },
      { startX: 0.85, startY: 0.7, endX: 0.7, endY: 0.35, progress: 0.5, speed: 0.008 },
    ];

    let rotationAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotationAngle += 0.003;

      const globeCenter = { x: width * 0.5, y: height * 0.52 };
      const globeRadius = Math.min(width, height) * 0.32;

      // 1. Draw Floating Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120, 180, 255, ${p.alpha * 0.5})`;
        ctx.fill();
      });

      // 2. Draw Globe Dotted Wireframe
      globeDots.forEach((dot) => {
        // Rotate in 3D
        const x3d = globeRadius * Math.sin(dot.phi) * Math.cos(dot.theta + rotationAngle);
        const y3d = globeRadius * Math.cos(dot.phi);
        const z3d = globeRadius * Math.sin(dot.phi) * Math.sin(dot.theta + rotationAngle);

        // Perspective projection
        const perspective = 400;
        const scale = perspective / (perspective + z3d);
        const screenX = globeCenter.x + x3d * scale;
        const screenY = globeCenter.y + y3d * scale;

        // Only render front hemisphere and fade back
        const alpha = (z3d / globeRadius + 1) * 0.35 + 0.1;

        if (scale > 0) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, dot.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(90, 150, 255, ${Math.max(0.05, alpha)})`;
          ctx.fill();
        }
      });

      // 3. Draw Nepal Center Pulsing Node
      const nepalX = globeCenter.x;
      const nepalY = globeCenter.y - globeRadius * 0.15;
      
      const pulseRadius = 12 + Math.sin(Date.now() * 0.005) * 4;
      const pulseGradient = ctx.createRadialGradient(nepalX, nepalY, 2, nepalX, nepalY, pulseRadius);
      pulseGradient.addColorStop(0, 'rgba(190, 220, 255, 0.9)');
      pulseGradient.addColorStop(0.5, 'rgba(99, 102, 241, 0.5)');
      pulseGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

      ctx.beginPath();
      ctx.arc(nepalX, nepalY, pulseRadius, 0, Math.PI * 2);
      ctx.fillStyle = pulseGradient;
      ctx.fill();

      // Center core pin
      ctx.beginPath();
      ctx.arc(nepalX, nepalY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#6366f1';
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      // 4. Draw Glowing Connection Arcs & Traveling Data Packets
      connections.forEach((conn) => {
        const startX = conn.startX * width;
        const startY = conn.startY * height;
        const endX = nepalX;
        const endY = nepalY;

        const cpX = (startX + endX) / 2;
        const cpY = Math.min(startY, endY) - 50;

        // Draw curved line
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(cpX, cpY, endX, endY);
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Traveling packet
        conn.progress += conn.speed;
        if (conn.progress > 1) conn.progress = 0;

        const t = conn.progress;
        const currX = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * cpX + t * t * endX;
        const currY = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * cpY + t * t * endY;

        ctx.beginPath();
        ctx.arc(currX, currY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#a5b4fc';
        ctx.shadowColor = '#818cf8';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 5. Radial Gradient Mask in Center for Text Readability
      const maskGradient = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height) * 0.55);
      maskGradient.addColorStop(0, 'rgba(7, 11, 20, 0.92)');
      maskGradient.addColorStop(0.4, 'rgba(7, 11, 20, 0.6)');
      maskGradient.addColorStop(1, 'rgba(7, 11, 20, 0.15)');

      ctx.fillStyle = maskGradient;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <canvas ref={canvasRef} className="w-full h-full opacity-85" />
    </div>
  );
};
