import { CONFIG } from '../data/config.js';
import { asset, reduced } from './ui.js';

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const HEIGHT = 4.9, EYE = 1.68, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (a) => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;

/* Pure layout: where each work hangs. `s` is the angle walked from the start.
   The ring grows with the collection, so 17 or 170 works use the same code. */
export function layout(works, cfg) {
  const items = works.map((w, i) => {
    const [, , cw, ch] = w.wallCrop || [0, 0, 1, 1];
    const aspect = (w.width * cw) / (w.height * ch);
    const inner = cfg.innerWall.includes(w.category);
    const area = w.featured ? 10.5 : i % 3 === 1 ? 4.6 : 6.4;
    let h = Math.min(Math.sqrt(area / aspect), 3.3);
    if (h * aspect > 4.9) h = 4.9 / aspect;
    return { work: w, inner, w: h * aspect, h };
  });
  const demand = (inner) => items.filter((i) => i.inner === inner).reduce((t, i) => t + i.w + cfg.minGap, 0) / TAU;
  const Ro = Math.max(cfg.minOuterRadius, demand(false), demand(true) + cfg.corridorWidth);
  const Ri = Ro - cfg.corridorWidth;
  for (const inner of [false, true]) {
    const row = items.filter((i) => i.inner === inner), R = inner ? Ri : Ro;
    const gap = (TAU * R - row.reduce((t, i) => t + i.w, 0)) / row.length;
    let at = inner ? 0.75 * R : 0;
    row.forEach((it, i) => { if (i) at += (row[i - 1].w + it.w) / 2 + gap; it.s = (at / R) % TAU; it.gap = gap; });
  }
  items.sort((a, b) => a.s - b.s);
  return { items, Ro, Ri, Rc: (Ro + Ri) / 2 };
}

function canvasTexture(T, w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export async function createGallery({ canvas, works, onFocus, onOpen, onWalk, onLost }) {
  const T = await import(THREE_URL);
  const lite = matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio || 1, lite ? 1.5 : 2);
  renderer.setPixelRatio(dpr);

  // The layout needs proportions; entries without width/height are measured here.
  await Promise.all(works.filter((w) => !w.width || !w.height).map(async (w) => {
    const im = new Image(); im.src = asset(w.thumb || w.image);
    await im.decode().catch(() => {});
    w.width = im.naturalWidth || 4; w.height = im.naturalHeight || 3;
  }));
  await Promise.race([
    Promise.all([document.fonts.load('500 40px Oswald'), document.fonts.load('400 20px "DM Mono"')]),
    new Promise((r) => setTimeout(r, 1500)),
  ]).catch(() => {});

  const { items, Ro, Ri, Rc } = layout(works, CONFIG.gallery);
  const C = CONFIG.colors;
  const scene = new T.Scene();
  scene.background = new T.Color('#141213');
  scene.fog = new T.Fog('#141213', 9, 34);
  const camera = new T.PerspectiveCamera(58, 1, 0.1, 80);
  const world = new T.Group();
  const seg = Math.min(512, Math.round(Ro * (lite ? 7 : 12)));

  /* ---------- surfaces ---------- */
  const noise = (g, w, h, n, a) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,240,225' : '0,0,0'},${Math.random() * a})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  };
  const wallTex = canvasTexture(T, 512, 1024, (g, w, h) => {
    const v = g.createLinearGradient(0, 0, 0, h);
    v.addColorStop(0, '#2a2523'); v.addColorStop(0.12, '#4a413b'); v.addColorStop(0.5, '#423b37');
    v.addColorStop(0.9, '#2d2826'); v.addColorStop(1, '#1d1a1a');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
    noise(g, w, h, 26000, 0.045);
    g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(0, 0, 2, h);           // panel joint
    g.fillStyle = 'rgba(255,235,215,.05)'; g.fillRect(2, 0, 1.5, h);
    g.fillStyle = '#131111'; g.fillRect(0, h * 0.972, w, h);          // skirting
    g.fillStyle = 'rgba(184,137,85,.5)'; g.fillRect(0, h * 0.969, w, 2);
  });
  wallTex.wrapS = T.RepeatWrapping;
  const wall = (R, side) => {
    const t = wallTex.clone(); t.repeat.x = Math.round((TAU * R) / 2.9);
    const m = new T.Mesh(new T.CylinderGeometry(R, R, HEIGHT, seg, 1, true), new T.MeshBasicMaterial({ map: t, side }));
    m.position.y = HEIGHT / 2; world.add(m); return m;
  };
  const walls = [wall(Ro, T.BackSide), wall(Ri, T.FrontSide)];

  const ring = (r0, r1, y, mat, up) => {
    const m = new T.Mesh(new T.RingGeometry(r0, r1, seg), mat);
    m.rotation.x = up ? -Math.PI / 2 : Math.PI / 2; m.position.y = y; return m;
  };
  world.add(ring(Ri, Ro, HEIGHT, new T.MeshBasicMaterial({ color: '#1b1818' })));
  const slot = new T.MeshBasicMaterial({ color: '#ffdcb4', fog: false });
  for (const r of [Ri + 0.55, Ro - 0.55]) world.add(ring(r - 0.025, r + 0.025, HEIGHT - 0.2, slot));
  const beams = Math.round((TAU * Rc) / 2.2);
  const beam = new T.InstancedMesh(new T.BoxGeometry(Ro - Ri, 0.17, 0.2), new T.MeshBasicMaterial({ color: '#2c2624' }), beams);
  const M = new T.Matrix4(), Q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), ONE = new T.Vector3(1, 1, 1);
  for (let i = 0; i < beams; i++) {
    const a = (i / beams) * TAU;
    M.compose(new T.Vector3(Math.cos(a) * Rc, HEIGHT - 0.08, Math.sin(a) * Rc), Q.setFromAxisAngle(Y, -a), ONE);
    beam.setMatrixAt(i, M);
  }
  beam.frustumCulled = false; world.add(beam);

  /* ---------- baked light: one lamp image per mood instead of a real light per work ---------- */
  const glowTex = canvasTexture(T, 256, 256, (g, w, h) => {
    g.translate(w / 2, h * 0.36); g.scale(1, 1.22);
    const r = g.createRadialGradient(0, -20, 0, 0, 0, w * 0.5);
    r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.35, 'rgba(255,255,255,.5)');
    r.addColorStop(0.7, 'rgba(255,255,255,.13)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(-w, -h, w * 2, h * 2);
  });
  const softTex = canvasTexture(T, 128, 128, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.55, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const shadowTex = canvasTexture(T, 128, 128, (g, w, h) => {
    g.shadowColor = '#000'; g.shadowBlur = 18; g.fillStyle = '#000';
    for (let i = 0; i < 2; i++) g.fillRect(22, 22, w - 44, h - 44);
  });
  const lights = []; // [material, full strength], raised together in the opening
  const lightMat = (map, color, opacity) => {
    const m = new T.MeshBasicMaterial({ map, color, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide });
    lights.push([m, opacity]); return m;
  };
  const warm = lightMat(glowTex, '#c98f5c', 0.62), violet = lightMat(glowTex, '#6a4bd0', 0.55);
  const poolWarm = lightMat(softTex, '#a06c42', 0.34), poolViolet = lightMat(softTex, '#5238ac', 0.36);
  const shadowMat = new T.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.6, depthWrite: false, side: T.DoubleSide });

  // Piece of cylinder hugging a wall. Cylinder angle t maps to ring angle PI/2 - t.
  const patch = (R, phi, width, y, height, mat, order) => {
    const len = width / R;
    const m = new T.Mesh(new T.CylinderGeometry(R, R, height, 24, 1, true, Math.PI / 2 - phi - len / 2, len), mat);
    m.position.y = y; m.renderOrder = order; return m;
  };

  /* ---------- artworks ---------- */
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const box = new T.BoxGeometry(1, 1, 1), plane = new T.PlaneGeometry(1, 1);
  const frameMats = {
    bronze: new T.MeshBasicMaterial({ color: '#6d5136' }), dark: new T.MeshBasicMaterial({ color: '#100e0e' }),
    mat: new T.MeshBasicMaterial({ color: '#d9d1c4' }), lamp: new T.MeshBasicMaterial({ color: '#8a6844' }),
  };
  const targets = [...walls];

  const labelTexture = (w) => canvasTexture(T, 512, 300, (g) => {
    g.fillStyle = '#e9e3d8'; g.fillRect(0, 0, 512, 300);
    g.fillStyle = '#211f20'; g.font = '500 42px Oswald, sans-serif';
    let line = '', y = 74;
    for (const word of w.title.toUpperCase().split(' ')) {
      if (line && g.measureText(`${line} ${word}`).width > 440) { g.fillText(line, 34, y); y += 52; line = word; } else line = line ? `${line} ${word}` : word;
    }
    g.fillText(line, 34, y);
    g.fillStyle = '#b05a2b'; g.fillRect(34, y + 26, 46, 4);
    g.fillStyle = '#5d5651'; g.font = '400 24px "DM Mono", monospace'; g.fillText(w.category, 34, y + 74);
  });

  items.forEach((it, idx) => {
    const { work, inner } = it, R = inner ? Ri : Ro, phi = -it.s, sign = inner ? 1 : -1;
    const g = it.group = new T.Group();
    const neon = /neon|installation/i.test(work.category), mural = work.category === 'Wall Murals';
    const portrait = work.category === 'Portraits';
    const border = mural ? 0.02 : portrait ? 0.2 : 0.075;
    const sag = ((it.w + border * 2) ** 2) / (8 * R);
    const front = (inner ? 0 : sag) + 0.09;                // how far the picture stands off the wall
    it.y = clamp(it.h / 2 + 0.62, 1.95, 2.45);
    it.normal = new T.Vector3(sign * Math.cos(phi), 0, sign * Math.sin(phi));
    const r = R + sign * front;
    it.pos = new T.Vector3(Math.cos(phi) * r, it.y, Math.sin(phi) * r);
    it.front = front;

    const body = new T.Group();
    body.position.copy(it.pos); body.rotation.y = Math.atan2(it.normal.x, it.normal.z);
    const add = (geo, mat, sx, sy, sz, x = 0, y = 0, z = 0) => {
      const m = new T.Mesh(geo, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); body.add(m); return m;
    };
    const depth = sag + 0.2;
    const hit = [add(box, mural || neon ? frameMats.dark : frameMats.bronze, it.w + border * 2, it.h + border * 2, depth, 0, 0, -depth / 2 - 0.012)];
    if (portrait) add(plane, frameMats.mat, it.w + border * 2 - 0.07, it.h + border * 2 - 0.07, 1, 0, 0, -0.008);
    it.mat = new T.MeshBasicMaterial({ color: '#000', toneMapped: false });
    hit.push(add(plane, it.mat, it.w, it.h, 1));
    hit.forEach((m) => { m.userData.idx = idx; targets.push(m); });
    if (!mural) {                                           // brass picture lamp
      add(box, frameMats.lamp, Math.min(it.w * 0.45, 0.9), 0.045, 0.07, 0, it.h / 2 + border + 0.16, 0.2);
      add(box, frameMats.lamp, 0.03, 0.03, 0.26, 0, it.h / 2 + border + 0.16, 0.06);
      add(box, slot, Math.min(it.w * 0.42, 0.84), 0.012, 0.045, 0, it.h / 2 + border + 0.134, 0.2);
    }
    g.add(body);

    const skin = (n) => R + sign * n;
    g.add(patch(skin(0.012), phi, it.w + 3, HEIGHT / 2, HEIGHT - 0.3, neon ? violet : warm, 2));
    g.add(patch(skin(0.02), phi, it.w + border * 2 + 0.75, it.y - 0.12, it.h + border * 2 + 0.75, shadowMat, 3));
    const label = new T.MeshBasicMaterial({ map: labelTexture(work), side: T.DoubleSide, color: '#c9c0b5' });
    if (!inner) { label.map.wrapS = T.RepeatWrapping; label.map.repeat.x = -1; label.map.offset.x = 1; }
    const side = (it.w / 2 + border + 0.5) / R;
    g.add(patch(skin(0.03), phi + side, 0.5, 1.28, 0.29, label, 0));
    const pool = new T.Mesh(plane, neon ? poolViolet : poolWarm);
    pool.rotation.set(-Math.PI / 2, 0, Math.atan2(it.normal.x, it.normal.z)); pool.scale.set(it.w + 1.8, 3.4, 1);
    pool.position.set(Math.cos(phi) * (R + sign * 1.3), 0.012, Math.sin(phi) * (R + sign * 1.3)); pool.renderOrder = 6;
    g.add(pool);
    world.add(g);
  });

  // Vinyl lettering fills long gaps on the inner wall so no artwork is ever repeated.
  const lettering = [CONFIG.studio, ...CONFIG.tagline.split('. '), ...CONFIG.altTagline.split('. ')].map((t) => t.replace(/\.$/, ''));
  items.filter((i) => i.inner && i.gap > 5).forEach((it, i) => {
    const tex = canvasTexture(T, 1024, 320, (g) => {
      g.fillStyle = C.ink; g.textAlign = 'center'; g.font = '500 92px Oswald, sans-serif';
      const words = lettering[i % lettering.length].toUpperCase().split(' '), cut = Math.ceil(words.length / 2);
      [words.slice(0, cut), words.slice(cut)].forEach((l, n) => g.fillText(l.join(' '), 512, 120 + n * 118));
      g.fillStyle = C.accent; g.fillRect(482, 276, 60, 5);
    });
    const m = new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.6, depthWrite: false });
    it.group.add(patch(Ri + 0.02, -(it.s + (it.w + it.gap) / 2 / Ri), 3.6, 2.3, 1.125, m, 2));
  });

  scene.add(world);
  /* ---------- polished floor: a mirrored hall seen through dark concrete ---------- */
  const floorTex = canvasTexture(T, 512, 512, (g, w, h) => { g.fillStyle = '#252120'; g.fillRect(0, 0, w, h); noise(g, w, h, 16000, 0.09); });
  floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping; floorTex.repeat.set(Ro / 1.5, Ro / 1.5);
  const floor = ring(Ri, Ro, 0, new T.MeshBasicMaterial({ map: floorTex, transparent: !lite, opacity: lite ? 1 : 0.8 }), true);
  floor.renderOrder = 5; scene.add(floor);
  let mirror = null;
  if (!lite) {
    mirror = world.clone(); mirror.scale.y = -1;
    mirror.traverse((o) => { if (o.renderOrder) o.renderOrder = Math.min(o.renderOrder, 4); });
    scene.add(mirror);
    items.forEach((it) => { it.twin = mirror.children[world.children.indexOf(it.group)]; });
  }

  /* ---------- streaming: only nearby textures stay in memory ---------- */
  const sight = Math.acos(Ri / Rc) + Math.acos(Ri / Ro);     // furthest angle a curved wall can be seen
  const loader = new T.TextureLoader();
  const load = (it) => {
    if (it.tex || it.loading) return; it.loading = true;
    const w = it.work;
    loader.load(asset(lite && w.thumb ? w.thumb : w.image), (t) => {
      it.loading = false;
      if (dead) return t.dispose();
      t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, maxAniso);
      const [x, y, cw, ch] = w.wallCrop || [0, 0, 1, 1];
      t.repeat.set(cw, ch); t.offset.set(x, 1 - y - ch);
      it.tex = t; it.mat.map = t; it.mat.needsUpdate = true; it.lit = 0;
    }, undefined, () => { it.loading = false; it.tex = null; it.failed = true; });
  };
  const unload = (it) => { it.tex.dispose(); it.tex = null; it.mat.map = null; it.mat.color.set('#000'); it.mat.needsUpdate = true; };
  const stream = () => items.forEach((it, i) => {
    const d = Math.abs(wrap(it.s - s)), near = d < sight + 0.35 || i === focus;
    it.group.visible = near; if (it.twin) it.twin.visible = near;
    if (d < sight + 0.6 && !it.failed) load(it); else if (it.tex && d > sight + 1.2 && i !== focus) unload(it);
  });

  /* ---------- camera ---------- */
  const viewOffset = () => (camera.aspect < 0.8 ? 5 : 4.3) / Rc; // stand this far before a work
  const start = items.findIndex((i) => !i.inner);
  let s = items[start].s - viewOffset(), sT = s, velocity = 0, focus = -1, t = 1, power = 0, px = 0, py = 0, pxT = 0, pyT = 0;
  let running = false, dead = false, last = 0, frame = 0, slow = 0;
  const make = () => ({ p: new T.Vector3(), q: new T.Quaternion(), fov: 58 });
  const from = make(), pose = make(), goal = make();
  const look = new T.Matrix4(), tmp = new T.Vector3(), UP = new T.Vector3(0, 1, 0);

  // Works ordered by distance from the point the visitor is looking at.
  const nearest = (at) => items.reduce((b, it) => (Math.abs(wrap(it.s - at)) < Math.abs(wrap(b.s - at)) ? it : b));
  const gaze = () => {
    const narrow = camera.aspect < 0.8;
    return nearest(s + viewOffset()).inner ? (narrow ? -0.84 : -0.66) : narrow ? 0.22 : 0.28;
  };
  let lean = 0;
  const setGoal = () => {
    if (focus < 0) {
      const a = -s;
      goal.p.set(Math.cos(a) * Rc, EYE, Math.sin(a) * Rc);
      const turn = a - Math.PI / 2 + lean + px * 0.16; // forward, turned towards the next work
      tmp.set(goal.p.x + Math.cos(turn), EYE + 0.05 - py * 0.07, goal.p.z + Math.sin(turn));
      goal.fov = camera.aspect < 0.8 ? 72 : 58;
    } else {
      const it = items[focus], space = CONFIG.gallery.corridorWidth - it.front - 0.7;
      const half = Math.max((it.h / 2 + 0.35) * 1.18, (it.w / 2 + 0.2) * 1.08 / camera.aspect);
      const d = Math.min(half / Math.tan((50 * Math.PI) / 360), space);
      goal.fov = clamp((Math.atan(half / d) * 360) / Math.PI, 30, 112);
      goal.p.copy(it.pos).addScaledVector(it.normal, d); goal.p.y = it.y - half * 0.1;
      tmp.copy(goal.p).sub(it.normal);
    }
    goal.q.setFromRotationMatrix(look.lookAt(goal.p, tmp, UP));
  };
  const travel = () => { from.p.copy(pose.p); from.q.copy(pose.q); from.fov = pose.fov; t = 0; };

  const setFocus = (i) => {
    if (i === focus) return;
    travel(); focus = i; velocity = 0;
    if (i >= 0) { s = sT = s + wrap(items[i].s - viewOffset() - s); stream(); }
    onFocus(i < 0 ? null : items[i].work);
  };
  const walk = (metres) => {
    if (focus >= 0) setFocus(-1);
    sT += metres / Rc; onWalk();
  };
  const step = (dir) => {
    const n = items.length;
    if (focus >= 0) return setFocus((focus + dir + n) % n);
    // Nearest work strictly ahead of (or behind) where the walk is heading.
    const here = sT + viewOffset();
    const gaps = items.map((it) => { const g = (((it.s - here) * dir) % TAU + TAU) % TAU; return g < 0.02 || g > TAU - 0.02 ? TAU : g; });
    sT += dir * Math.min(...gaps); onWalk();
  };

  const tick = (now) => {
    if (!running) return;
    requestAnimationFrame(tick);
    const raw = (now - last) / 1000, dt = Math.min(raw, 0.05); last = now;
    const calm = reduced();
    if (Math.abs(velocity) > 0.01 && !dragging) { sT += (velocity * dt) / Rc; velocity *= Math.exp(-dt * 3); }
    s += (sT - s) * (1 - Math.exp(-dt * (calm ? 30 : 3.4)));
    const k = 1 - Math.exp(-dt * 3); px += (pxT - px) * k; py += (pyT - py) * k;
    if (calm) px = py = 0;
    lean += (gaze() - lean) * (1 - Math.exp(-dt * (calm ? 30 : 2.2)));
    t = calm ? 1 : Math.min(1, t + dt / CONFIG.gallery.focusSeconds);
    power = calm ? 1 : Math.min(1, power + dt / 2.2);
    setGoal();
    if (t >= 1) { pose.p.copy(goal.p); pose.q.copy(goal.q); pose.fov = goal.fov; } else {
      const e = ease(t);
      pose.p.lerpVectors(from.p, goal.p, e); pose.q.slerpQuaternions(from.q, goal.q, e); pose.fov = from.fov + (goal.fov - from.fov) * e;
    }
    camera.position.copy(pose.p); camera.quaternion.copy(pose.q);
    if (camera.fov !== pose.fov) { camera.fov = pose.fov; camera.updateProjectionMatrix(); }
    lights.forEach(([m, o]) => { m.opacity = o * power; });
    items.forEach((it, i) => {
      if (!it.tex) return;
      it.lit += ((focus >= 0 && i !== focus ? 0.35 : i === hover ? 1 : 0.93) - it.lit) * (1 - Math.exp(-dt * 5));
      it.mat.color.setScalar(it.lit * power);
    });
    if (frame++ % 12 === 0) stream();
    // Below about 24 fps: drop resolution. The limit sits under 30 fps so battery-saver caps do not trigger it.
    slow = raw > 0.042 && raw < 0.5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 50 && dpr > 1) { dpr = Math.max(1, dpr * 0.8); slow = 0; renderer.setPixelRatio(dpr); resize(); }
    renderer.render(scene, camera);
  };

  /* ---------- input ---------- */
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  let dragging = null, hover = -1;
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(targets.filter((m) => m.userData.idx === undefined || items[m.userData.idx].group.visible), false)[0];
    return hit?.object.userData.idx ?? -1;
  };
  const open = () => { if (focus >= 0) onOpen(items[focus].work, rectOf(items[focus])); };
  const rectOf = (it) => {
    const r = canvas.getBoundingClientRect(), xs = [], ys = [];
    const right = new T.Vector3().crossVectors(UP, it.normal);
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      const v = it.pos.clone().addScaledVector(right, (x * it.w) / 2); v.y += (y * it.h) / 2; v.project(camera);
      xs.push(((v.x + 1) / 2) * r.width + r.left); ys.push(((1 - v.y) / 2) * r.height + r.top);
    }
    const x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  };
  const ac = new AbortController(), on = (el, ev, fn, o = {}) => el.addEventListener(ev, fn, { signal: ac.signal, ...o });
  on(canvas, 'wheel', (e) => {
    e.preventDefault();
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    walk(clamp(d * (e.deltaMode ? 30 : 1), -160, 160) * 0.011);
  }, { passive: false });
  on(canvas, 'pointerdown', (e) => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId);
    dragging = { x: e.clientX, y: e.clientY, moved: 0, at: performance.now() }; velocity = 0;
  });
  on(canvas, 'pointermove', (e) => {
    pxT = (e.clientX / innerWidth) * 2 - 1; pyT = (e.clientY / innerHeight) * 2 - 1;
    if (!dragging) { if (e.pointerType === 'mouse') { hover = pick(e); canvas.style.cursor = hover >= 0 ? 'pointer' : 'grab'; } return; }
    const dx = e.clientX - dragging.x, dy = e.pointerType === 'touch' ? e.clientY - dragging.y : 0, now = performance.now();
    dragging.moved += Math.abs(dx) + Math.abs(dy); dragging.x = e.clientX; dragging.y = e.clientY;
    if (dragging.moved < 8) return;
    canvas.style.cursor = 'grabbing';
    const m = -(dx + dy) * (9 / Math.min(innerWidth, 1100));
    velocity = clamp(m / Math.max(0.008, (now - dragging.at) / 1000), -7, 7); dragging.at = now;
    walk(m);
  });
  on(canvas, 'pointerup', (e) => {
    const d = dragging; dragging = null; if (!d) return;
    if (d.moved >= 8) { if (performance.now() - d.at > 90) velocity = 0; return; }
    const i = pick(e);
    if (i >= 0 && i === focus) open(); else if (i >= 0) { onWalk(); setFocus(i); } else if (focus >= 0) setFocus(-1);
  });
  on(canvas, 'pointercancel', () => { dragging = null; });
  on(canvas, 'pointerleave', () => { pxT = pyT = 0; hover = -1; });
  on(canvas, 'webglcontextlost', (e) => { e.preventDefault(); dispose(); onLost(); });
  on(document, 'visibilitychange', () => { last = performance.now(); });

  const resize = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  on(window, 'resize', resize);

  function dispose() {
    if (dead) return; dead = true; running = false; ac.abort();
    items.forEach((it) => it.tex?.dispose());
    const seen = new Set();
    scene.traverse((o) => { o.geometry?.dispose(); if (o.material && !seen.has(o.material)) { seen.add(o.material); o.material.map?.dispose(); o.material.dispose(); } });
    renderer.dispose();
  }

  resize(); stream(); lean = gaze(); setGoal();
  pose.p.copy(goal.p); pose.q.copy(goal.q);

  return {
    step, open, dispose, walk,
    unfocus: () => setFocus(-1),
    focusNearest: () => {
      onWalk(); setFocus(items.indexOf(nearest(sT + viewOffset())));
    },
    intro: () => { if (!reduced()) { s = sT - 3.4 / Rc; } },
    play: () => { if (running || dead) return; running = true; last = performance.now(); resize(); requestAnimationFrame(tick); },
    pause: () => { running = false; },
    get focused() { return focus >= 0 ? items[focus].work : null; },
  };
}
