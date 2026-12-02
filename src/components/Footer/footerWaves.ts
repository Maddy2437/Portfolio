const tau = Math.PI * 2;

function hill(x: number, center: number, width: number) {
  return Math.exp(-(((x - center) / width) ** 2));
}

function contour(x: number, time: number, lower: boolean) {
  const left = .95 * hill(x, -.015, .122) + .34 * hill(x, lower ? .179 : .209, .068);
  const right = .99 * hill(x, 1.02, .122) + .35 * hill(x, lower ? .793 : .838, .076);
  return left + right + .027 * Math.sin(x * tau * 2 + time + (lower ? 2.2 : 0));
}

function drawWave(
  context: CanvasRenderingContext2D,
  width: number,
  top: number,
  height: number,
  time: number,
  lower: boolean,
) {
  const bottom = top + height;
  const columns = Math.min(285, Math.ceil(width / 6));
  const rows = width < 650 ? 13 : 19;
  const depth = Math.min(height * .81, 108);
  const ridgeY = (x: number) => bottom - contour(x, time, lower) * height;

  const crossing = (x: number) => (
    hill(x, lower ? .18 : .217, .053) + hill(x, lower ? .805 : .835, .056)
  ) * height * (lower ? .17 : .29);
  const samples = Array.from({ length: columns }, (_, col) => {
    const x = col / (columns - 1);
    return { x, y: ridgeY(x), edge: Math.max(0, 1 - Math.min(x, 1 - x) * 2.65), crossing: crossing(x) };
  });
  for (let row = 0; row < rows; row++) {
    const z = row / (rows - 1);
    const fold = Math.sin(z * Math.PI);
    context.fillStyle = `rgba(1, 241, 174, ${.62 * (1 - z * .87)})`;
    context.beginPath();
    for (const sample of samples) {
      if (sample.edge < .03) continue;
      const ripple = Math.sin(sample.x * tau * 3.25 + z * 2.7 - time * .7) * depth * .19;
      const x = sample.x * width + (row % 2) * 2.4 + ripple * .29;
      const y = sample.y + z * (depth * (.42 + sample.edge * .58) + ripple) - sample.crossing * fold;
      if (y > bottom - 1) continue;
      const point = (.55 + sample.edge) * (1 - z * .38);
      context.rect(x, y, point, point * .76);
    }
    context.fill();
  }

  const folds = context.createLinearGradient(0, 0, width, 0);
  folds.addColorStop(.08, '#00ddab00');
  folds.addColorStop(.17, '#28ffcf99');
  folds.addColorStop(.23, '#28ffcf70');
  folds.addColorStop(.34, '#00ddab00');
  folds.addColorStop(.66, '#00ddab00');
  folds.addColorStop(.80, '#28ffcf77');
  folds.addColorStop(.875, '#28ffcf77');
  folds.addColorStop(.96, '#00ddab00');
  context.beginPath();
  for (const sample of samples) {
    context.lineTo(sample.x * width, sample.y - sample.crossing * .83 + 3);
  }
  context.strokeStyle = folds;
  context.shadowColor = '#00ffba';
  context.shadowBlur = 9;
  context.lineWidth = .75;
  context.stroke();

  const light = context.createLinearGradient(0, 0, width, 0);
  light.addColorStop(0, '#00ffc4b0');
  light.addColorStop(.095, '#92ffe7');
  light.addColorStop(.195, '#00f5bc80');
  light.addColorStop(.32, '#00d79406');
  light.addColorStop(.68, '#00d79406');
  light.addColorStop(.815, '#00f5bc95');
  light.addColorStop(.94, '#a4ffeb');
  light.addColorStop(1, '#00ffc4e5');
  context.beginPath();
  for (let col = 0; col <= 140; col++) {
    const x = col / 140;
    context.lineTo(x * width, ridgeY(x));
  }
  context.strokeStyle = light;
  context.shadowColor = '#00ffba';
  context.shadowBlur = 14;
  context.lineWidth = 1.45;
  context.stroke();
  context.shadowBlur = 5;
  context.lineWidth = .7;
  context.stroke();
  context.shadowBlur = 0;
}

export function renderFooterWaves(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context || !window.ResizeObserver || !window.IntersectionObserver) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let seen = false;
  let time = 0;
  let previousTime = 0;
  let width = 0;
  let height = 0;
  let upperHeight = 0;
  let lowerHeight = 0;

  function paint() {
    if (!context || !width || !height) return;
    context.save();
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();

    drawWave(context, width, 0, upperHeight, time, false);
    drawWave(context, width, height - lowerHeight, lowerHeight, time * .82, true);
  }

  function resize() {
    const footer = canvas.parentElement;
    const row = footer?.querySelector('.footer-row');
    const bottom = footer?.querySelector('.footer-bottom');
    if (!footer || !row || !bottom || !context) return;
    const rect = footer.getBoundingClientRect();
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    upperHeight = row.getBoundingClientRect().top - rect.top;
    lowerHeight = rect.bottom - bottom.getBoundingClientRect().top - 12;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint();
  }

  function tick(now: number) {
    if (!previousTime || now - previousTime >= 40) {
      if (previousTime) time += Math.min(80, now - previousTime) / 1800;
      previousTime = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    if (seen && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
    else paint();
  }

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    updatePlayback();
  });
  visibility.observe(canvas);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', updatePlayback);
  reduced.addEventListener('change', updatePlayback);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    visibility.disconnect();
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', updatePlayback);
    reduced.removeEventListener('change', updatePlayback);
  };
}
