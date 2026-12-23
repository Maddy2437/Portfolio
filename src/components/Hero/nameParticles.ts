export const nameColors = ['#f4fff9', '#36efaa'] as const;
const words = ['MADHAV', 'SONI'] as const;
const assemblySeconds = 2.15;
const cycleSeconds = 10;
const releaseSeconds = .76;
const reassemblyStart = .98;
const reassemblySeconds = 1.4;
const tau = Math.PI * 2;

interface Particle {
  x: number;
  y: number;
  startX: number;
  startY: number;
  phase: number;
  delay: number;
  excursion: number;
}

function unitProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothProgress(value: number) {
  const progress = unitProgress(value);
  return progress * progress * (3 - 2 * progress);
}

export function createNameParticles(
  canvas: HTMLCanvasElement,
  onAssembled: () => void,
): (() => void) | undefined {
  const context = canvas.getContext('2d');
  const stencil = document.createElement('canvas');
  const mask = stencil.getContext('2d', { willReadFrequently: true });
  if (!context || !mask) return;

  const compact = matchMedia('(max-width: 700px)');
  const limited = (navigator.hardwareConcurrency || 8) <= 4;
  const interval = limited ? 32 : 15;
  let width = 0;
  let height = 0;
  let ratio = 1;
  let spacing = 2.5;
  let groups: Particle[][] = [[], [], [], []];
  let frame = 0;
  let lastFrame = 0;
  let elapsed = 0;
  let assembled = false;
  let visible = true;
  let disposed = false;
  let lightTheme = false;
  let palette: readonly string[] = nameColors;

  function paint() {
    if (!context) return;
    // Clear every backing pixel, including rows rounded up at fractional pixel ratios.
    context.save();
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
    // Read light-mode tokens only on a theme change; keep the dark particle palette and timing intact.
    const nextLightTheme = document.documentElement.dataset.theme === 'light';
    if (nextLightTheme !== lightTheme) {
      lightTheme = nextLightTheme;
      if (lightTheme) {
        const tokens = getComputedStyle(document.documentElement);
        palette = [tokens.getPropertyValue('--light-text').trim(), tokens.getPropertyValue('--light-accent-hover').trim()];
      } else {
        palette = nameColors;
      }
    }
    const lit = Math.min(1, elapsed / .34);
    const drift = Math.min(1, elapsed / assemblySeconds);
    const opening = elapsed < assemblySeconds;
    const cycleTime = elapsed % cycleSeconds;
    const regrouping = elapsed >= cycleSeconds && cycleTime < reassemblyStart + reassemblySeconds + .37;

    groups.forEach((particles, index) => {
      context.fillStyle = palette[Math.floor(index / 2)];
      context.globalAlpha = lit * (index % 2 === 0 ? .95 : .57);
      const size = spacing * (index % 2 === 0 ? .78 : .58);
      const radius = size / 2;
      context.beginPath();
      for (const particle of particles) {
        let travel = 0;
        if (opening) {
          const progress = unitProgress((elapsed - particle.delay) / (assemblySeconds - particle.delay));
          travel = (1 - progress) ** 3;
        } else if (regrouping) {
          const release = smoothProgress((cycleTime - particle.delay * .29) / releaseSeconds);
          const returnHome = smoothProgress((cycleTime - reassemblyStart - particle.delay * .5) / reassemblySeconds);
          travel = release * (1 - returnHome);
        }
        const phase = elapsed * 1.12 + particle.phase;
        const pulse = Math.max(0, Math.sin(elapsed * .66 + particle.phase)) ** 14;
        const wander = particle.excursion * pulse * drift;
        const x = particle.x + (particle.startX - particle.x) * travel
          + Math.cos(phase) * (drift * .32 + wander);
        const y = particle.y + (particle.startY - particle.y) * travel
          + Math.sin(phase * 1.15) * (drift * .32 + wander)
          + travel * (1 - travel) * Math.sin(particle.phase) * height * .52;
        // Skip particles that would leave a clipped sliver at the canvas boundary.
        if (x - radius < 0 || y - radius < 0 || x + radius > width || y + radius > height) continue;
        context.rect(x - radius, y - radius, size, size);
      }
      context.fill();
    });
    context.globalAlpha = 1;
  }

  function measure() {
    if (!context || !mask) return;
    const nextWidth = Math.floor(canvas.clientWidth);
    const nextHeight = Math.floor(canvas.clientHeight);
    const nextRatio = Math.min(devicePixelRatio || 1, limited ? 1.5 : 2);
    if (!nextWidth || !nextHeight || (width === nextWidth && height === nextHeight && ratio === nextRatio)) return;
    width = nextWidth;
    height = nextHeight;
    ratio = nextRatio;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    stencil.width = width;
    stencil.height = height;

    let fontSize = Math.min(height * .76, width * .2);
    const setFont = () => { mask.font = `400 ${fontSize}px "Madhav Wordmark", "DM Sans", sans-serif`; };
    setFont();
    const measureWords = () => words.map(word => mask.measureText(word).width);
    let widths = measureWords();
    const gapRatio = .30;
    const measuredWidth = widths[0] + widths[1] + fontSize * gapRatio;
    if (measuredWidth > width * .965) {
      fontSize *= width * .965 / measuredWidth;
      setFont();
      widths = measureWords();
    }
    const gap = fontSize * gapRatio;
    const left = (width - widths[0] - widths[1] - gap) / 2;
    const { actualBoundingBoxAscent, actualBoundingBoxDescent } = mask.measureText(words[0]);
    const baseline = (height + actualBoundingBoxAscent - actualBoundingBoxDescent) / 2;
    mask.fillText(words[0], left, baseline);
    mask.fillText(words[1], left + widths[0] + gap, baseline);
    const pixels = mask.getImageData(0, 0, width, height).data;
    const budget = compact.matches ? 1100 : limited ? 2400 : 4100;
    spacing = Math.max(compact.matches ? 1.3 : 2, Math.sqrt(width * fontSize * .34 / budget));
    groups = [[], [], [], []];

    for (let y = spacing / 2; y < height; y += spacing) {
      for (let x = spacing / 2; x < width; x += spacing) {
        if (pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] < 140) continue;
        const phase = Math.random() * tau;
        const distance = .1 + Math.random() * .9;
        const color = x < left + widths[0] + gap / 2 ? 0 : 2;
        groups[color + (Math.random() < .22 ? 1 : 0)].push({
          x, y, phase,
          startX: width * .5 + Math.cos(phase) * width * .46 * distance,
          startY: height * .5 + Math.sin(phase) * height * .48 * distance,
          delay: Math.random() * .73,
          excursion: Math.random() < .075 ? 3 + Math.random() * Math.min(11, fontSize * .13) : 0,
        });
      }
    }
    paint();
  }

  function tick(now: number) {
    if (!lastFrame || now - lastFrame >= interval) {
      elapsed += lastFrame ? Math.min(.08, (now - lastFrame) / 1000) : 0;
      lastFrame = now;
      paint();
      if (!assembled && elapsed >= assemblySeconds) {
        assembled = true;
        onAssembled();
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    cancelAnimationFrame(frame);
    lastFrame = 0;
    if (visible && !document.hidden && !disposed) frame = requestAnimationFrame(tick);
  }

  const resize = new ResizeObserver(measure);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  });

  async function start() {
    try {
      await document.fonts.load('400 64px "Madhav Wordmark"', words.join(' '));
    } catch {
      // Canvas will use the fallback font if the wordmark cannot load.
    }
    if (disposed) return;
    measure();
    resize.observe(canvas);
    intersection.observe(canvas);
    document.addEventListener('visibilitychange', syncPlayback);
    window.addEventListener('resize', measure);
  }

  void start();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    intersection.disconnect();
    document.removeEventListener('visibilitychange', syncPlayback);
    window.removeEventListener('resize', measure);
  };
}
