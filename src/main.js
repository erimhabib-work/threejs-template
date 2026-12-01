// Starter: a presenter-led scene on the one clock, with deep links, checks hooks, presenter keys and quality levels.
// Replace the scene; keep the plumbing. See CLAUDE.md for the conventions this file sets up.
import * as THREE from 'three';
import { createClock, ease } from './clock.js';
import { BEATS } from './beats.js';

const params = new URLSearchParams(location.search);
const capture = params.has('capture');
const reducedMotion =
  !params.has('motion') && !capture && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- renderer, with a fallback when WebGL is unavailable ----------
const canvas = document.getElementById('scene');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: capture });
} catch (e) {
  document.getElementById('fallback').hidden = false;
  canvas.remove();
  window.__ready = true;
  throw e;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// ---------- scene: replace everything in this block ----------
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0b0d12');
scene.fog = new THREE.Fog('#0b0d12', 12, 30);

const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 200); // one lens, chosen once and locked

const sun = new THREE.DirectionalLight('#fff3e0', 3);
sun.position.set(-4, 6, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun, new THREE.HemisphereLight('#9fb4ff', '#2a1d14', 0.6));

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(6, 64).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: '#1c2230', roughness: 0.85 }),
);
ground.receiveShadow = true;

const hero = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 64, 32),
  new THREE.MeshStandardMaterial({ color: '#0084ff', roughness: 0.25, metalness: 0.1 }),
);
hero.castShadow = true;
scene.add(ground, hero);

// update(state): draw the scene as a pure function of the clock's state
function update(state) {
  const { beat, t, idle } = state;
  // the hero drops in on the first beat with an overshoot, then breathes while idle
  const drop = beat === 0 ? ease.outBack(t) : 1;
  const breathe = capture ? 0 : Math.sin(idle * (Math.PI / 1.2)) * 0.03;
  hero.position.y = 0.6 + (1 - drop) * 2 + breathe;
}
// ---------- end of scene ----------

// ---------- camera path ----------
const from = new THREE.Vector3(), to = new THREE.Vector3(), lookA = new THREE.Vector3(), lookB = new THREE.Vector3();
function placeCamera({ beat, t }) {
  const prev = BEATS[Math.max(0, beat - 1)].cam, cur = BEATS[beat].cam;
  const k = beat === 0 ? 1 : ease.inOutCubic(t);
  from.fromArray(prev.pos); to.fromArray(cur.pos);
  lookA.fromArray(prev.look); lookB.fromArray(cur.look);
  camera.position.lerpVectors(from, to, k);
  camera.lookAt(lookA.lerp(lookB, k));
}

// ---------- quality levels (Q): the presenter's escape hatch on a slow machine ----------
const QUALITY = [
  { name: 'full', dpr: 2, shadows: true },
  { name: 'medium', dpr: 1.5, shadows: true },
  { name: 'low', dpr: 1, shadows: false },
];
let quality = Math.min(QUALITY.length - 1, Number(params.get('q') ?? 0));
function applyQuality() {
  const q = QUALITY[quality];
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.dpr));
  renderer.shadowMap.enabled = q.shadows;
  scene.traverse((o) => o.material && (o.material.needsUpdate = true));
  resize();
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// ---------- clock, deep links, check hooks ----------
const clock = createClock(BEATS, { reducedMotion });
if (params.has('beat')) clock.set(Number(params.get('beat')) - 1, Number(params.get('t') ?? 1)); // 1-based in URLs
if (capture) document.body.classList.add('capture');

window.__piece = {
  beats: BEATS.length,
  state: clock.state,
  set: (beat, t) => { clock.set(beat - 1, t); frame(0); },
};

// ---------- presenter keys ----------
const hud = document.getElementById('hud');
const numeral = document.getElementById('numeral');
let cursorTimer;
window.addEventListener('mousemove', () => {
  document.body.classList.remove('hide-cursor');
  clearTimeout(cursorTimer);
  cursorTimer = setTimeout(() => document.body.classList.add('hide-cursor'), 2000);
});
window.addEventListener('keydown', (e) => {
  const s = clock.state;
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) clock.go(s.beat + 1);
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) clock.go(s.beat - 1);
  else if (e.key === 'Home') clock.set(0, 1);
  else if (e.key === 'End') clock.set(BEATS.length - 1, 1);
  else if (/^[1-9]$/.test(e.key)) clock.set(Number(e.key) - 1, 1);
  else if (e.key === 'f' || e.key === 'F')
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  else if (e.key === 'p' || e.key === 'P') hud.hidden = !hud.hidden;
  else if (e.key === 'q' || e.key === 'Q') { quality = (quality + 1) % QUALITY.length; applyQuality(); }
  else return;
  e.preventDefault();
});

// ---------- loop ----------
let last = performance.now(), worst = 0, sum = 0, n = 0;
function frame(dt) {
  if (!capture) clock.tick(dt);
  update(clock.state);
  placeCamera(clock.state);
  renderer.render(scene, camera);
  numeral.textContent = String(clock.state.beat + 1);
}
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const t0 = performance.now();
  frame(dt);
  const ms = performance.now() - t0;
  worst = Math.max(worst, ms); sum += ms; n++;
  if (!hud.hidden && n % 30 === 0) {
    hud.textContent = `frame ${(sum / n).toFixed(1)} ms avg · ${worst.toFixed(1)} ms worst\n` +
      `draw calls ${renderer.info.render.calls} · quality ${QUALITY[quality].name}`;
    worst = 0; sum = 0; n = 0;
  }
  requestAnimationFrame(loop);
}

applyQuality();
frame(0);
window.__ready = true; // set once fonts and models have loaded; await them before this line
requestAnimationFrame(loop);
