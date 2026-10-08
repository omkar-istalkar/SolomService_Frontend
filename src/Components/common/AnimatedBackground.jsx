import React, { useEffect, useRef } from "react";
import "./AnimatedBackground.css";

export default function AnimatedBackground({ variant = "dashboard" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse state with smooth lerp
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false
    };

    const ripples = [];

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Helper to get accent color from CSS
    function getAccentColor() {
      const style = getComputedStyle(document.documentElement);
      const accent = style.getPropertyValue("--primary-accent").trim();
      return accent || "#f5c542";
    }

    // Convert hex to rgb
    function hexToRgb(hex) {
      let c = hex.replace("#", "");
      if (c.length === 3) c = c.split("").map((x) => x + x).join("");
      const num = parseInt(c, 16);
      if (isNaN(num)) return { r: 245, g: 197, b: 66 };
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
      };
    }

    // Event Listeners
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleClick = (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 180,
        opacity: 0.35
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    // Initialize variant objects
    let time = 0;

    // Particles array
    const particleCount = variant === "network" || variant === "particles" ? 35 : 22;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1,
      baseAlpha: Math.random() * 0.4 + 0.2
    }));

    // Data flow streams
    const streams = Array.from({ length: 8 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: Math.random() * 1.5 + 0.5,
      length: Math.random() * 120 + 80,
      opacity: Math.random() * 0.3 + 0.1
    }));

    // Geometric Shapes
    const shapes = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 80 + 40,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.003,
      type: Math.random() > 0.5 ? "hexagon" : "circle"
    }));

    // Render loop
    const render = () => {
      time += 0.015;
      const rgb = hexToRgb(getAccentColor());
      const accentRgb = `${rgb.r}, ${rgb.g}, ${rgb.b}`;

      // Lerp mouse
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle mouse spotlight background glow
      if (mouse.active && !prefersReducedMotion) {
        const spotGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          350
        );
        spotGlow.addColorStop(0, `rgba(${accentRgb}, 0.06)`);
        spotGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = spotGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw Ripples on click
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.5;
        r.opacity *= 0.96;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${r.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (r.opacity < 0.01 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // VARIANT 1: WAVES (Login, Register, Home)
      if (variant === "waves") {
        // Draw flowing gold gradient ribbons
        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          ctx.moveTo(0, height * 0.5);
          for (let x = 0; x <= width; x += 20) {
            const wave1 = Math.sin(x * 0.003 + time * 0.8 + w) * 60;
            const wave2 = Math.cos(x * 0.002 - time * 0.5 + w) * 40;
            const y = height * (0.4 + w * 0.15) + wave1 + wave2;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();

          const waveGlow = ctx.createLinearGradient(0, 0, width, height);
          waveGlow.addColorStop(0, `rgba(${accentRgb}, ${0.03 - w * 0.008})`);
          waveGlow.addColorStop(0.5, `rgba(${accentRgb}, ${0.06 - w * 0.01})`);
          waveGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = waveGlow;
          ctx.fill();
        }

        // Floating particles
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${p.baseAlpha})`;
          ctx.fill();
        });
      }

      // VARIANT 2: DASHBOARD (Default Dashboard Overview)
      else if (variant === "dashboard") {
        // Subtle grid lines
        ctx.strokeStyle = `rgba(${accentRgb}, 0.025)`;
        ctx.lineWidth = 1;
        const gridSize = 60;
        const shiftX = (mouse.x - width / 2) * 0.02;
        const shiftY = (mouse.y - height / 2) * 0.02;

        for (let x = (shiftX % gridSize); x < width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = (shiftY % gridSize); y < height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Slow diagonal traveling light beam
        const beamX = (time * 40) % (width + height);
        ctx.beginPath();
        ctx.moveTo(beamX, 0);
        ctx.lineTo(beamX - height, height);
        ctx.strokeStyle = `rgba(${accentRgb}, 0.03)`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Particles
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${p.baseAlpha * 0.7})`;
          ctx.fill();
        });
      }

      // VARIANT 3: GEOMETRY (Projects Page)
      else if (variant === "geometry") {
        shapes.forEach((s) => {
          s.rotation += s.vRot;
          const parallaxX = s.x + (mouse.x - width / 2) * 0.015;
          const parallaxY = s.y + (mouse.y - height / 2) * 0.015;

          ctx.save();
          ctx.translate(parallaxX, parallaxY);
          ctx.rotate(s.rotation);
          ctx.strokeStyle = `rgba(${accentRgb}, 0.05)`;
          ctx.lineWidth = 1.5;

          if (s.type === "hexagon") {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const hx = s.size * Math.cos(angle);
              const hy = s.size * Math.sin(angle);
              if (i === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s.size, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });

        // Dust particles
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, 0.2)`;
          ctx.fill();
        });
      }

      // VARIANT 4: NETWORK (API & Integration Page)
      else if (variant === "network") {
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${p.baseAlpha})`;
          ctx.fill();

          // Connect nearby nodes
          for (let j = idx + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              const lineAlpha = (1 - dist / 140) * 0.12;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${accentRgb}, ${lineAlpha})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          // Mouse attraction & connection
          const mDx = p.x - mouse.x;
          const mDy = p.y - mouse.y;
          const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
          if (mDist < 160) {
            const mLineAlpha = (1 - mDist / 160) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${mLineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      }

      // VARIANT 5: SECURITY (Auth Pages Generator)
      else if (variant === "security") {
        const centerX = width * 0.5 + (mouse.x - width / 2) * 0.01;
        const centerY = height * 0.5 + (mouse.y - height / 2) * 0.01;

        for (let r = 1; r <= 4; r++) {
          const radius = (r * 90 + Math.sin(time + r) * 15) % 400;
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - radius / 400) * 0.08})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Orbiting dots
          const orbAngle = time * (0.3 / r) + r;
          const orbX = centerX + Math.cos(orbAngle) * radius;
          const orbY = centerY + Math.sin(orbAngle) * radius;
          ctx.beginPath();
          ctx.arc(orbX, orbY, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, 0.3)`;
          ctx.fill();
        }
      }

      // VARIANT 6: PARTICLES (Users Management)
      else if (variant === "particles") {
        particles.forEach((p) => {
          // Gentle attraction toward mouse
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 200 && dist > 10) {
            p.vx += (dx / dist) * 0.02;
            p.vy += (dy / dist) * 0.02;
          }

          // Drag
          p.vx *= 0.98;
          p.vy *= 0.98;

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${p.baseAlpha * 0.8})`;
          ctx.fill();
        });
      }

      // VARIANT 7: DATA-FLOW (Export Data Page)
      else if (variant === "data-flow") {
        streams.forEach((s) => {
          s.x += s.speed;
          if (s.x > width + s.length) {
            s.x = -s.length;
            s.y = Math.random() * height;
          }

          const lineGlow = ctx.createLinearGradient(s.x - s.length, s.y, s.x, s.y);
          lineGlow.addColorStop(0, "rgba(0, 0, 0, 0)");
          lineGlow.addColorStop(1, `rgba(${accentRgb}, ${s.opacity})`);

          ctx.beginPath();
          ctx.moveTo(s.x - s.length, s.y);
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = lineGlow;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Stream head dot
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${s.opacity * 1.5})`;
          ctx.fill();
        });
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, [variant]);

  return (
    <div className="animated-background-wrapper" aria-hidden="true">
      <canvas ref={canvasRef} className="animated-background-canvas" />
    </div>
  );
}
