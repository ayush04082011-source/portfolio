(function initStarfieldCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let nodes = [];
  let animationFrameId = null;

  const pointer = {
    x: -9999,
    y: -9999,
    active: false
  };

  function setupScene() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    const starCount = isMobile ? 60 : 110;
    const nodeCount = isMobile ? 24 : 48;

    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.35,
      alpha: Math.random() * 0.55 + 0.15,
      twinkle: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2
    }));

    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      size: Math.random() * 2 + 1.6,
      isAccent: Math.random() > 0.72
    }));
  }

  function renderFrame(time) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const pulse = prefersReducedMotion
        ? s.alpha
        : s.alpha + Math.sin(time * 0.0018 + s.phase) * 0.18;
      ctx.fillStyle = `rgba(232, 236, 244, ${Math.max(0.08, Math.min(0.85, pulse))})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const linkDist = width < 768 ? 125 : 175;
    const pointerRadius = 190;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!prefersReducedMotion) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius && dist > 1) {
            n.x += (dx / dist) * 0.25;
            n.y += (dy / dist) * 0.25;
          }
        }
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.24;
          ctx.strokeStyle = a.isAccent && b.isAccent
            ? `rgba(168, 85, 247, ${alpha})`
            : `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < pointerRadius) {
          const alpha = (1 - pDist / pointerRadius) * 0.34;
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.isAccent
        ? "rgba(192, 132, 252, 0.72)"
        : "rgba(34, 211, 238, 0.78)";
      ctx.fillRect(a.x - a.size / 2, a.y - a.size / 2, a.size, a.size);
    }

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  window.addEventListener("resize", () => {
    setupScene();
    if (prefersReducedMotion) {
      renderFrame(0);
    }
  });

  setupScene();
  if (prefersReducedMotion) {
    renderFrame(0);
  } else {
    animationFrameId = window.requestAnimationFrame(renderFrame);
  }

  window.addEventListener("beforeunload", () => {
    if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
  });
})();
