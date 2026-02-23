/* ===========================
   LINK-IN-BIO — Interactions
   =========================== */

document.addEventListener("DOMContentLoaded", () => {
  // Parallax orbs on mouse/touch move
  const orbs = document.querySelectorAll(".orb");

  const handlePointerMove = (x, y) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;

    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 15;
      orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
  };

  document.addEventListener("mousemove", (e) => {
    requestAnimationFrame(() => handlePointerMove(e.clientX, e.clientY));
  });

  document.addEventListener(
    "touchmove",
    (e) => {
      const touch = e.touches[0];
      requestAnimationFrame(() =>
        handlePointerMove(touch.clientX, touch.clientY),
      );
    },
    { passive: true },
  );

  // Ripple effect on button click
  document.querySelectorAll(".link-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.15);
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out forwards;
                pointer-events: none;
            `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement("style");
  style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(2.5);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
});
