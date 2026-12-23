/**
 * A canvas of exactly COUNT dots that rest as an even grid over the whole canvas, then gather
 * into text. Each dot is a spring pulled to its place and pushed away by the pointer. The loop
 * only runs while something moves.
 */
export const COUNT = 5000;

const STEP = 1000 / 60;
const DAMPING = 0.78;

// Repeatable pseudo-random numbers, so nothing differs between two builds of the same shape
const noise = (index) => {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/** Dots spaced evenly inside the glyphs of `text`, as large as `box` allows. */
function sampleText(text, box, font) {
  const scale = 2; // finer than a pixel, for the tight spacing on phones
  const canvas = document.createElement('canvas');
  const width = (canvas.width = Math.ceil(box.width * scale));
  const height = (canvas.height = Math.ceil(box.height * scale));
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.font = `900 100px ${font}`;
  const at100 = ctx.measureText(text);
  const glyphWidth = at100.actualBoundingBoxLeft + at100.actualBoundingBoxRight;
  const glyphHeight = at100.actualBoundingBoxAscent + at100.actualBoundingBoxDescent;
  const ratio = Math.min(width / glyphWidth, height / glyphHeight) * 0.99;
  ctx.font = `900 ${100 * ratio}px ${font}`;
  ctx.fillText(
    text,
    (width - glyphWidth * ratio) / 2 + at100.actualBoundingBoxLeft * ratio,
    (height - glyphHeight * ratio) / 2 + at100.actualBoundingBoxAscent * ratio
  );

  const { data } = ctx.getImageData(0, 0, width, height);
  const collect = (gap) => {
    const points = [];
    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 127) points.push([x, y]);
      }
    }
    return points;
  };

  // The widest spacing that still gives every dot a place
  let low = 1;
  let high = 80;
  for (let i = 0; i < 16; i += 1) {
    const middle = (low + high) / 2;
    if (collect(middle).length >= COUNT) low = middle;
    else high = middle;
  }
  const points = collect(low);
  // A few places too many: leave them out here and there rather than in one corner
  const extra = points.length - COUNT;
  for (let i = 0; i < extra; i += 1) points.splice(Math.floor(noise(i) * points.length), 1);

  return {
    gap: low / scale,
    points: points.map(([x, y]) => [box.left + x / scale, box.top + y / scale]),
  };
}

function sampleGrid(width, height) {
  const gap = Math.sqrt((width * height) / COUNT);
  const columns = Math.ceil(width / gap);
  const rows = Math.ceil(COUNT / columns);
  return {
    gap,
    points: Array.from({ length: COUNT }, (_, index) => [
      (((index % columns) + 0.5) * width) / columns,
      ((Math.floor(index / columns) + 0.5) * height) / rows,
    ]),
  };
}

export function createStatsField(canvas, { stage, texts, font, animated }) {
  const ctx = canvas.getContext('2d');
  const x = new Float32Array(COUNT);
  const y = new Float32Array(COUNT);
  const vx = new Float32Array(COUNT);
  const vy = new Float32Array(COUNT);
  const toX = new Float32Array(COUNT);
  const toY = new Float32Array(COUNT);
  const wait = new Float32Array(COUNT);
  const pull = Float32Array.from({ length: COUNT }, (_, index) => 0.014 + noise(index) * 0.012);
  const order = Array.from({ length: COUNT }, (_, index) => index);

  let box = null;
  let shapes = [];
  let current = null; // index of the text on show, null while the dots rest as a grid
  let size = 2;
  let toSize = 2;
  let alpha = 0.4;
  let toAlpha = 0.4;
  let width = 0;
  let height = 0;
  let colors = {};
  let pointer = null;
  let frame = 0;
  let last = 0;
  let owed = 0;

  const readColors = () => {
    const style = getComputedStyle(canvas);
    colors = { rest: style.getPropertyValue('--dot'), moving: style.getPropertyValue('--dot-moving') };
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = alpha;
    const half = size / 2;
    // Two passes, so the fill colour changes once rather than per dot
    [false, true].forEach((moving) => {
      ctx.fillStyle = moving ? colors.moving : colors.rest;
      for (let i = 0; i < COUNT; i += 1) {
        const away = Math.abs(toX[i] - x[i]) + Math.abs(toY[i] - y[i]) > 9;
        if (away === moving) ctx.fillRect(x[i] - half, y[i] - half, size, size);
      }
    });
  };

  const advance = () => {
    let busy = Math.abs(toSize - size) + Math.abs(toAlpha - alpha) > 0.01;
    size += (toSize - size) * 0.08;
    alpha += (toAlpha - alpha) * 0.08;

    for (let i = 0; i < COUNT; i += 1) {
      if (wait[i] > 0) {
        wait[i] -= 1;
        busy = true;
      } else {
        vx[i] += (toX[i] - x[i]) * pull[i];
        vy[i] += (toY[i] - y[i]) * pull[i];
      }
      if (pointer) {
        const dx = x[i] - pointer.x;
        const dy = y[i] - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < pointer.radius) {
          const force = ((1 - distance / pointer.radius) * pointer.force) / distance;
          vx[i] += dx * force;
          vy[i] += dy * force;
        }
      }
      vx[i] *= DAMPING;
      vy[i] *= DAMPING;
      x[i] += vx[i];
      y[i] += vy[i];
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > 0.02) busy = true;
    }
    // A push lasts one step: a pointer that stands still lets the dots come home
    pointer = null;
    return busy;
  };

  const loop = (now) => {
    owed = Math.min(owed + now - last, STEP * 3);
    last = now;
    let busy = true;
    while (owed >= STEP && busy) {
      busy = advance();
      owed -= STEP;
    }
    draw();
    frame = busy ? requestAnimationFrame(loop) : 0;
  };

  const wake = () => {
    if (frame) return;
    last = performance.now() - STEP;
    owed = 0;
    frame = requestAnimationFrame(loop);
  };

  // Sampled when first needed, so none of it slows the page down while it loads
  const shapeOf = (index) => (shapes[index] ??= sampleText(texts[index], box, font));

  /** Give every dot a place in `shape`. Left goes to left, so the crowd moves without tangling. */
  const assign = (shape, instant) => {
    const byX = (a, b) => a[0] - b[0] || a[1] - b[1];
    const places = [...shape.points].sort(byX);
    order.sort((a, b) => x[a] - x[b] || y[a] - y[b]);
    order.forEach((dot, place) => {
      [toX[dot], toY[dot]] = places[place];
      wait[dot] = instant ? 0 : (place / COUNT) * 14 + noise(dot) * 10;
      if (instant) {
        x[dot] = toX[dot];
        y[dot] = toY[dot];
        vx[dot] = 0;
        vy[dot] = 0;
      }
    });
    toSize = current === null ? 2 : shape.gap * 0.76;
    toAlpha = current === null ? 0.4 : 1;
    if (instant) {
      size = toSize;
      alpha = toAlpha;
    }
  };

  const layout = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const own = canvas.getBoundingClientRect();
    const rect = stage.getBoundingClientRect();
    box = {
      left: rect.left - own.left,
      top: rect.top - own.top,
      width: rect.width,
      height: rect.height,
    };
    shapes = [];
    assign(current === null ? sampleGrid(width, height) : shapeOf(current), true);
    draw();
  };

  readColors();
  layout();

  return {
    layout,
    show(index) {
      current = index;
      if (!box) return;
      assign(shapeOf(index), !animated);
      if (animated) wake();
      else draw();
    },
    /** `clientX/Y` as in a pointer event; a tap pushes harder than a passing pointer. */
    push({ clientX, clientY }, hard) {
      if (!animated || current === null) return;
      const own = canvas.getBoundingClientRect();
      const reach = Math.min(width * 0.2, 260);
      pointer = {
        x: clientX - own.left,
        y: clientY - own.top,
        radius: hard ? reach : reach * 0.42,
        force: hard ? 46 : 9,
      };
      wake();
    },
    recolor() {
      readColors();
      draw();
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}
