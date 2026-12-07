// import './style.css';

// const lerp = (a, b, n) => (1 - n) * a + n * b;
// const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
// const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

// // Cursor Animation......................................................................................

// const cursor = document.querySelector('.cursor');

// let mouseX = 9999;
// let mouseY = 9999;

// window.addEventListener('mousemove', (e) => {
//   mouseX = e.clientX;
//   mouseY = e.clientY;
// });

// let cx = mouseX,
//   cy = mouseY,
//   lastX = mouseX,
//   lastY = mouseY;

// function animate() {
//   // move the cursor toward the real cursor a little each frame -> the "lag"
//   cx = lerp(cx, mouseX, 0.18);
//   cy = lerp(cy, mouseY, 0.18);

//   // speed + direction from how far the mouse moved since last frame
//   const vx = mouseX - lastX;
//   const vy = mouseY - lastY;
//   lastX = mouseX;
//   lastY = mouseY;
//   const speed = clamp(Math.hypot(vx, vy), 0, 40);
//   const stretch = 1 + speed / 60;
//   const angle = Math.atan2(vy, vx) * (180 / Math.PI);

//   cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${angle}deg) scaleX(${stretch} scaleY(${1 / (stretch * 0, 4 + 0.6)}))`;

//   requestAnimationFrame(animate);
// }

// animate();

// pointer field animation......................................................................

// const title = document.getElementById('hero-title');

// // split each word into one <span class="ch"> per character
// title.querySelectorAll('.word').forEach((word) => {
//   const text = word.textContent;
//   word.textContent = '';
//   [...text].forEach((ch) => {
//     const span = document.createElement('span');
//     span.className = 'ch';
//     span.textContent = ch;
//     word.appendChild(span);
//   });
// });

// const chars = [...title.querySelectorAll('.ch')];
// const state = chars.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));
// let rects = [];

// // measure each character's center once, and again on resize -
// // never inside the animation loop, it's expensive
// function measure() {
//   rects = chars.map((el) => {
//     const r = el.getBoundingClientRect();
//     return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
//   });
// }
// measure();

// window.addEventListener('resize', measure);

// const RADIUS = 140;
// const STRENGTH = 34;

// function animate2() {
//   for (let i = 0; i < chars.length; i++) {
//     const r = rects[i];
//     const d = dist(mouseX, mouseY, r.cx, r.cy);

//     if (d < RADIUS) {
//       const falloff = 1 - d / RADIUS; // 1 = right at the cursor, 0 = at the edge
//       const angle = Math.atan2(r.cy - mouseY, r.cx - mouseX);
//       state[i].tx = Math.cos(angle) * falloff * STRENGTH;
//       state[i].ty = Math.sin(angle) * falloff * STRENGTH;
//     } else {
//       state[i].tx = 0;
//       state[i].ty = 0;
//     }

//     state[i].x = lerp(state[i].x, state[i].tx, 0.14);
//     state[i].y = lerp(state[i].y, state[i].ty, 0.14);
//     chars[i].style.transform =
//       `translate3d(${state[i].x}px, ${state[i].y}px, 0)`;
//   }
//   requestAnimationFrame(animate2);
// }

// Image Trail Effect...................................................................................

const zone = document.querySelector('[data-trail-zone]');
const layer = document.getElementById('trail-layer');
const cursor = document.querySelector('.cursor');

const images = [
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=400',
];

const POOL_SIZE = 8;
const pool = [];

for (let i = 0; i < POOL_SIZE; i++) {
  const el = document.createElement('div');
  el.className = 'trail-item';

  const img = document.createElement('img');
  img.src = images[i % images.length];

  el.appendChild(img);
  layer.appendChild(el);
  pool.push(el);
}

let poolIndex = 0;
let lastX = null;
let lastY = null;
let inside = false;

function dist(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

zone.addEventListener('mouseenter', () => {
  inside = true;
});

zone.addEventListener('mouseleave', () => {
  inside = false;
  lastX = null;
  lastY = null;
  cursor.style.opacity = '0';
});

window.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.clientX - 25}px`;
  cursor.style.top = `${e.clientY - 25}px`;
  cursor.style.opacity = '1';

  if (!inside) return;

  if (lastX === null) {
    lastX = e.clientX;
    lastY = e.clientY;
    return;
  }

  if (dist(e.clientX, e.clientY, lastX, lastY) < 70) return;

  lastX = e.clientX;
  lastY = e.clientY;

  const el = pool[poolIndex % POOL_SIZE];
  poolIndex++;

  const rot = (Math.random() * 16 - 8).toFixed(1);

  el.classList.remove('show');
  el.style.transition = 'none';

  el.style.transform = `translate3d(${e.clientX - 75}px, ${e.clientY - 95}px, 0) scale(.6) rotate(${rot}deg)`;

  void el.offsetWidth;

  el.style.transition = '';

  requestAnimationFrame(() => {
    el.classList.add('show');

    el.style.transform = `translate3d(${e.clientX - 75}px, ${e.clientY - 95}px, 0) scale(1) rotate(${rot}deg)`;
  });

  clearTimeout(el._hideTimer);

  el._hideTimer = setTimeout(() => {
    el.classList.remove('show');
    el.style.transform = `translate3d(${e.clientX - 75}px, ${e.clientY - 95}px, 0) scale(.8) rotate(${rot}deg)`;
  }, 820);
});
