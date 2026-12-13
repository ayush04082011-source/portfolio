(function initSkillSphere() {
  const container = document.getElementById("skill-sphere");
  const skills = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.sphereSkills) || [];
  if (!container || !skills.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = [];
  const total = skills.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < total; i++) {
    const y = 1 - (i / Math.max(1, total - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    const el = document.createElement("span");
    el.className = `pp-sphere-tag pp-sphere-tag--${skills[i].tone || "white"}`;
    el.textContent = skills[i].label;
    container.appendChild(el);

    items.push({
      el,
      ox: Math.cos(theta) * radiusAtY,
      oy: y,
      oz: Math.sin(theta) * radiusAtY
    });
  }

  let rotX = 0.0032;
  let rotY = 0.0055;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  function rotatePoint(item, angleX, angleY) {
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const x1 = item.ox * cosY - item.oz * sinY;
    const z1 = item.oz * cosY + item.ox * sinY;

    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const y2 = item.oy * cosX - z1 * sinX;
    const z2 = z1 * cosX + item.oy * sinX;

    item.ox = x1;
    item.oy = y2;
    item.oz = z2;
  }

  function layoutItems() {
    const sphereRadius = Math.min(container.clientWidth, container.clientHeight) * 0.42 || 126;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const depth = (item.oz + 1) / 2; // 0 (back) -> 1 (front)
      const scale = 0.68 + depth * 0.5;
      const opacity = 0.25 + depth * 0.75;
      const px = item.ox * sphereRadius;
      const py = item.oy * sphereRadius;

      item.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      item.el.style.opacity = opacity.toFixed(3);
      item.el.style.zIndex = String(Math.round(depth * 100));
    }
  }

  function tick() {
    if (!prefersReducedMotion) {
      if (!isDragging) {
        rotX *= 0.985;
        rotY *= 0.985;
        if (Math.abs(rotX) < 0.0018) rotX = 0.0018;
        if (Math.abs(rotY) < 0.0042) rotY = 0.0042;
      }

      for (let i = 0; i < items.length; i++) {
        rotatePoint(items[i], rotX, rotY);
      }
      layoutItems();
      window.requestAnimationFrame(tick);
    }
  }

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    container.setPointerCapture(e.pointerId);
  });

  container.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    rotY = dx * 0.0032;
    rotX = -dy * 0.0032;
  });

  function stopDrag() {
    isDragging = false;
  }

  container.addEventListener("pointerup", stopDrag);
  container.addEventListener("pointercancel", stopDrag);
  window.addEventListener("resize", layoutItems);

  layoutItems();
  if (!prefersReducedMotion) {
    window.requestAnimationFrame(tick);
  }
})();
