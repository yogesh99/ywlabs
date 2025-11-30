import { useEffect, useRef } from "react";

export default function ParticleCanvas({
  count = 60,
  maxSpeed = 0.6,
  size = 3,
  interactive = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = [];
    const mouse = { x: null, y: null, radius: 120 };

    // Create particles
    for (let i = 0; i < count; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const vx = (Math.random() - 0.5) * maxSpeed;
      const vy = (Math.random() - 0.5) * maxSpeed;
      particles.push({ x, y, vx, vy });
    }

    // Mouse tracking
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    // Resize handler
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    // Animation loop
    function animate() {
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Interaction with mouse
        if (interactive && mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            // Push away
            p.x += (dx / dist) * 2;
            p.y += (dy / dist) * 2;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        const colors = ["#8b5cf6", "#06b6d4", "#fff"];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        //ctx.fillStyle = "rgba(255,255,255,0.8)"; // bright dots
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, [count, maxSpeed, size, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
}
