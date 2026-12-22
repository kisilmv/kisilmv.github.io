'use strict';

/**
 * Сніг на першому екрані головної сторінки (зимове оформлення, стилі — winter.css).
 * Малюється на canvas; зупиняється, коли перший екран поза полем зору. Позаду тексту сніжинки
 * майже зникають, щоб їх не сплутати з крапками й діакритичними знаками.
 */
(function () {
  const STORAGE_KEY = 'winter-snow';
  const root = document.documentElement;
  const canvas = document.querySelector('.winter-snowfall');
  const toggle = document.querySelector('.winter-toggle');

  if (!root.hasAttribute('data-season') || !canvas || !canvas.getContext) {
    return;
  }

  const context = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let flakes = [];
  let textAreas = [];
  let frame = 0;
  let lastTime = 0;
  let isVisible = true;
  let isEnabled = true;

  try {
    isEnabled = window.localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch (error) {
    /* Сховище недоступне: сніг увімкнено. */
  }

  const createFlake = () => {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + depth * 2.2,
      speed: 14 + depth * 26,
      sway: 6 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + depth * 0.5
    };
  };

  const TEXT_FADE = 28;
  const TEXT_ALPHA = 0.12;

  const measureText = () => {
    const origin = canvas.getBoundingClientRect();
    textAreas = Array.from(document.querySelectorAll('.winter-greeting-title, .winter-greeting-text, .hero-content')).map((element) => {
      const box = element.getBoundingClientRect();
      return {
        left: box.left - origin.left,
        right: box.right - origin.left,
        top: box.top - origin.top,
        bottom: box.bottom - origin.top
      };
    });
  };

  /* 1 — далеко від тексту, TEXT_ALPHA — просто під ним, між ними плавний перехід */
  const visibilityAt = (x, y) => {
    const distance = textAreas.reduce((nearest, area) => {
      const dx = Math.max(area.left - x, 0, x - area.right);
      const dy = Math.max(area.top - y, 0, y - area.bottom);
      return Math.min(nearest, Math.hypot(dx, dy));
    }, TEXT_FADE);
    return TEXT_ALPHA + (1 - TEXT_ALPHA) * (distance / TEXT_FADE);
  };

  const resize = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) {
      return;
    }
    const scaleX = width ? nextWidth / width : 1;
    const scaleY = height ? nextHeight / height : 1;
    width = nextWidth;
    height = nextHeight;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(110, Math.round((width * height) / 9500));
    flakes.forEach((flake) => {
      flake.x *= scaleX;
      flake.y *= scaleY;
    });
    flakes = flakes.slice(0, count);
    while (flakes.length < count) {
      flakes.push(createFlake());
    }
  };

  const draw = (time) => {
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#ffffff';
    flakes.forEach((flake) => {
      const x = flake.x + Math.sin(time / 1800 + flake.phase) * flake.sway;
      context.globalAlpha = flake.alpha * visibilityAt(x, flake.y);
      context.beginPath();
      context.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    });
  };

  const step = (time) => {
    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    flakes.forEach((flake) => {
      flake.y += flake.speed * delta;
      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
    });
    draw(time);
    frame = window.requestAnimationFrame(step);
  };

  const update = () => {
    window.cancelAnimationFrame(frame);
    resize();
    measureText();
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(isEnabled));
    }
    if (reducedMotion.matches) {
      draw(0);
    } else if (!isEnabled) {
      context.clearRect(0, 0, width, height);
    } else if (isVisible) {
      lastTime = window.performance.now();
      frame = window.requestAnimationFrame(step);
    }
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      isEnabled = !isEnabled;
      try {
        window.localStorage.setItem(STORAGE_KEY, isEnabled ? 'on' : 'off');
      } catch (error) {
        /* Вибір діятиме до перезавантаження. */
      }
      update();
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(canvas);
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(update).observe(canvas);
  } else {
    window.addEventListener('resize', update);
  }

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', update);
  }

  update();
})();
