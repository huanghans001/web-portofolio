import * as THREE from './vendor/three.module.js';
import { FOOL_VOLUME } from './assets/fool-volume.js';

export const ORBIT_SKILLS = [
  {
    id: 'blender',
    name: 'Blender',
    tier: 'Core · Since 2021',
    detail: 'Primary 3D suite for modeling, look development, lighting, and visual scenes.',
    radius: 2.34,
    tiltX: 0.36,
    tiltZ: -0.2,
    speed: 0.34,
    phase: 0.45,
    color: 0xffb829,
    hex: '#ffb829',
    core: true,
  },
  {
    id: '3dsmax',
    name: '3ds Max',
    tier: 'Core · Since 2021',
    detail: 'Structured 3D modeling, architectural geometry, and freelance asset workflows.',
    radius: 2.56,
    tiltX: -0.32,
    tiltZ: 0.26,
    speed: -0.28,
    phase: 3.55,
    color: 0xa98bff,
    hex: '#a98bff',
    core: true,
  },
  {
    id: 'python',
    name: 'Python',
    tier: 'Exploring',
    detail: 'Scripting, algorithms, and computer science coursework at UNDIP.',
    radius: 2.86,
    tiltX: 0.48,
    tiltZ: 0.18,
    speed: 0.21,
    phase: 1.15,
    color: 0xe6e8f2,
    hex: '#e6e8f2',
    core: false,
  },
  {
    id: 'cpp',
    name: 'C++',
    tier: 'Exploring',
    detail: 'Data structures, algorithmic problem solving, and memory-aware code.',
    radius: 3.02,
    tiltX: -0.42,
    tiltZ: -0.24,
    speed: 0.18,
    phase: 2.55,
    color: 0xa98bff,
    hex: '#a98bff',
    core: false,
  },
  {
    id: 'htmljs',
    name: 'HTML / JS',
    tier: 'Exploring',
    detail: 'Interactive web interfaces and deployed coursework apps on Vercel.',
    radius: 3.16,
    tiltX: 0.22,
    tiltZ: -0.4,
    speed: -0.17,
    phase: 4.35,
    color: 0xffb829,
    hex: '#ffb829',
    core: false,
  },
  {
    id: 'figma',
    name: 'Figma',
    tier: 'Exploring',
    detail: 'Interface layout, prototyping, and visual planning before building.',
    radius: 2.94,
    tiltX: -0.18,
    tiltZ: 0.44,
    speed: 0.2,
    phase: 5.3,
    color: 0xe0566a,
    hex: '#e0566a',
    core: false,
  },
  {
    id: 'git',
    name: 'Git',
    tier: 'Exploring',
    detail: 'Version control and public repositories hosted on GitHub.',
    radius: 3.26,
    tiltX: 0.4,
    tiltZ: 0.34,
    speed: -0.15,
    phase: 0.05,
    color: 0xd4d6e3,
    hex: '#d4d6e3',
    core: false,
  },
];

function drawSkillBadgeTexture(skill) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const aura = ctx.createRadialGradient(cx, cy, 42, cx, cy, 114);
  aura.addColorStop(0, skill.core ? 'rgba(255, 184, 41, 0.32)' : 'rgba(128, 82, 255, 0.22)');
  aura.addColorStop(0.65, 'rgba(128, 82, 255, 0.07)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, size, size);

  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = '#07070d';
  ctx.fill();
  ctx.lineWidth = skill.core ? 5 : 3.5;
  ctx.strokeStyle = skill.hex;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (skill.id === 'blender') {
    ctx.strokeStyle = '#ffb829';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(7, 5, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7, 5, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(-32, -4);
    ctx.moveTo(-4, -13);
    ctx.lineTo(-20, -26);
    ctx.moveTo(-10, 11);
    ctx.lineTo(-26, 26);
    ctx.stroke();
  } else if (skill.id === '3dsmax') {
    ctx.strokeStyle = '#a98bff';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.lineTo(20, -26);
    ctx.lineTo(-2, -1);
    ctx.lineTo(24, 26);
    ctx.lineTo(-22, 26);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-9, -13);
    ctx.lineTo(9, -13);
    ctx.stroke();
  } else if (skill.id === 'python') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-22, -24, 28, 20, 8);
    ctx.stroke();
    ctx.strokeStyle = '#ffb829';
    ctx.beginPath();
    ctx.roundRect(-6, 4, 28, 20, 8);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-12, -14, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffb829';
    ctx.beginPath();
    ctx.arc(12, 14, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (skill.id === 'cpp') {
    ctx.strokeStyle = '#a98bff';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const x = Math.cos(a) * 30;
      const y = Math.sin(a) * 30;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('C++', 0, 2);
  } else if (skill.id === 'htmljs') {
    ctx.strokeStyle = '#ffb829';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-13, -17);
    ctx.lineTo(-28, 0);
    ctx.lineTo(-13, 17);
    ctx.moveTo(13, -17);
    ctx.lineTo(28, 0);
    ctx.lineTo(13, 17);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(6, -22);
    ctx.lineTo(-6, 22);
    ctx.stroke();
  } else if (skill.id === 'figma') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-18, -28, 18, 18, 9);
    ctx.roundRect(0, -28, 18, 18, 9);
    ctx.roundRect(-18, -10, 18, 18, 9);
    ctx.roundRect(-18, 8, 18, 18, 9);
    ctx.stroke();
    ctx.strokeStyle = '#e0566a';
    ctx.beginPath();
    ctx.arc(9, -1, 9, 0, Math.PI * 2);
    ctx.stroke();
  } else if (skill.id === 'git') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5.5;
    ctx.save();
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.roundRect(-22, -22, 44, 44, 6);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(0, 15);
    ctx.moveTo(2, -9);
    ctx.lineTo(13, 2);
    ctx.stroke();
    ctx.fillStyle = '#ffb829';
    ctx.beginPath();
    ctx.arc(0, -13, 5, 0, Math.PI * 2);
    ctx.arc(0, 15, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a98bff';
    ctx.beginPath();
    ctx.arc(13, 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(skill.name, cx, cy + 94);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createStarSpriteTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.28, 'rgba(220, 210, 255, 0.85)');
  g.addColorStop(0.6, 'rgba(128, 82, 255, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

function createSefirahSealGroup() {
  const group = new THREE.Group();

  const ringPts = [];
  const segs = 96;
  const rOuter = 2.08;
  const rInner = 1.94;
  for (let i = 0; i < segs; i += 1) {
    const a1 = (i / segs) * Math.PI * 2;
    const a2 = ((i + 1) / segs) * Math.PI * 2;
    ringPts.push(
      Math.cos(a1) * rOuter, Math.sin(a1) * rOuter, 0,
      Math.cos(a2) * rOuter, Math.sin(a2) * rOuter, 0
    );
    ringPts.push(
      Math.cos(a1) * rInner, Math.sin(a1) * rInner, 0,
      Math.cos(a2) * rInner, Math.sin(a2) * rInner, 0
    );
    if (i % 4 === 0) {
      ringPts.push(
        Math.cos(a1) * rInner, Math.sin(a1) * rInner, 0,
        Math.cos(a1) * rOuter, Math.sin(a1) * rOuter, 0
      );
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPts, 3));
  const ringMat = new THREE.LineBasicMaterial({
    color: 0x8052ff,
    transparent: true,
    opacity: 0.3,
  });
  const outerRing = new THREE.LineSegments(ringGeo, ringMat);
  outerRing.position.z = -0.3;
  group.add(outerRing);

  const triPts = [];
  const rTri = 1.92;
  for (let i = 0; i < 3; i += 1) {
    const a1 = (i * Math.PI * 2) / 3 + Math.PI / 2;
    const a2 = (((i + 1) % 3) * Math.PI * 2) / 3 + Math.PI / 2;
    triPts.push(
      Math.cos(a1) * rTri, Math.sin(a1) * rTri, 0,
      Math.cos(a2) * rTri, Math.sin(a2) * rTri, 0
    );
  }
  const triGeo = new THREE.BufferGeometry();
  triGeo.setAttribute('position', new THREE.Float32BufferAttribute(triPts, 3));
  const triMat = new THREE.LineBasicMaterial({
    color: 0xffb829,
    transparent: true,
    opacity: 0.25,
  });
  const triangle = new THREE.LineSegments(triGeo, triMat);
  triangle.position.z = -0.38;
  group.add(triangle);

  const flareGeo = new THREE.BufferGeometry();
  flareGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, -2.45, -0.22, 0, 2.45, -0.22], 3)
  );
  const flareMat = new THREE.LineBasicMaterial({
    color: 0xb69cff,
    transparent: true,
    opacity: 0.26,
  });
  const flare = new THREE.Line(flareGeo, flareMat);
  group.add(flare);

  return { group, outerRing, triangle, ringMat, triMat, flareMat };
}

function buildOrbitTrack(skill) {
  const pts = [];
  const segs = 96;
  const euler = new THREE.Euler(skill.tiltX, 0, skill.tiltZ, 'XYZ');
  const vec = new THREE.Vector3();
  for (let i = 0; i <= segs; i += 1) {
    const a = (i / segs) * Math.PI * 2;
    vec.set(Math.cos(a) * skill.radius, 0, Math.sin(a) * skill.radius).applyEuler(euler);
    pts.push(vec.x, vec.y, vec.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: skill.core ? 0xa98bff : 0x7c8098,
    transparent: true,
    opacity: skill.core ? 0.26 : 0.14,
  });
  return { line: new THREE.Line(geo, mat), material: mat, euler };
}

export function initFoolUniverse({ canvas, interactionLayer, onSelectSkill, reducedMotion }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9.6);

  const getDpr = () => Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(getDpr());
  renderer.setSize(window.innerWidth, window.innerHeight);

  const root = new THREE.Group();
  scene.add(root);

  // Volumetric 3D Fool Pathway Emblem with jewel-like crisp GLSL particles.
  const count = FOOL_VOLUME.length / 4;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const cWhite = new THREE.Color('#f4f2ff');
  const cIris = new THREE.Color('#956eff');
  const cDeepIris = new THREE.Color('#6f42ff');
  const cSaffron = new THREE.Color('#ffb829');
  const cSilver = new THREE.Color('#c8cde4');

  for (let i = 0; i < count; i += 1) {
    const x = FOOL_VOLUME[i * 4] * 1.78;
    const y = FOOL_VOLUME[i * 4 + 1] * 1.78;
    const z = FOOL_VOLUME[i * 4 + 2] * 2.15;
    const layer = FOOL_VOLUME[i * 4 + 3];

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const hash = Math.sin(i * 12.9898) * 43758.5453;
    const frac = hash - Math.floor(hash);

    let col = cWhite;
    if (layer === 2) {
      col = frac > 0.84 ? cSaffron : cWhite;
      sizes[i] = 5.4 + frac * 2.2;
    } else if (layer === 1) {
      if (frac < 0.52) col = cIris;
      else if (frac < 0.78) col = cDeepIris;
      else if (frac < 0.9) col = cSilver;
      else col = cSaffron;
      sizes[i] = 4.4 + frac * 2.2;
    } else {
      col = frac > 0.5 ? cWhite : cSaffron;
      sizes[i] = 6.2 + frac * 2.6;
    }

    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
    phases[i] = frac * Math.PI * 2;
  }

  const emblemGeo = new THREE.BufferGeometry();
  emblemGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  emblemGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  emblemGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  emblemGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const emblemUniforms = {
    uTime: { value: 0 },
    uDisperse: { value: 0.0 },
    uOpacity: { value: 1.0 },
    uPointer: { value: new THREE.Vector3(99, 99, 0) },
    uPixelRatio: { value: getDpr() },
  };

  const emblemMat = new THREE.ShaderMaterial({
    uniforms: emblemUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;

      uniform float uTime;
      uniform float uDisperse;
      uniform float uOpacity;
      uniform vec3 uPointer;
      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 basePos = position;

        // Subtle living breath across 3D axes
        basePos.x += sin(uTime * 0.85 + aPhase) * 0.014;
        basePos.y += cos(uTime * 0.95 + aPhase * 1.25) * 0.014;
        basePos.z += sin(uTime * 0.7 + aPhase * 0.75) * 0.022;

        // Scroll dispersion expands particles smoothly into deep nebula mist
        vec3 radial = normalize(basePos + vec3(0.001));
        basePos += radial * uDisperse * (1.2 + sin(aPhase) * 0.6);

        // Real-time 3D cursor repulsion and swirl
        vec3 diff = basePos - uPointer;
        float dist = length(diff.xy);
        float influence = smoothstep(0.88, 0.0, dist) * (1.0 - uDisperse * 0.7);
        vec2 swirl = vec2(-diff.y, diff.x);
        basePos.xy += (normalize(diff.xy + vec2(0.0001)) * 0.3 + swirl * 0.2) * influence;
        basePos.z += influence * 0.38;

        vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * uPixelRatio * (8.5 / max(1.5, -mvPosition.z));

        vColor = aColor;
        vAlpha = (0.5 + 0.22 * sin(uTime * 1.6 + aPhase)) * uOpacity;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.06, d);
        float sparkle = pow(core, 1.7);
        gl_FragColor = vec4(vColor, sparkle * vAlpha);
      }
    `,
  });

  const emblemPoints = new THREE.Points(emblemGeo, emblemMat);
  root.add(emblemPoints);

  const seal = createSefirahSealGroup();
  root.add(seal.group);

  // Subtle deep Gray Fog specks and pulsing Crimson Stars
  const starTex = createStarSpriteTexture();
  const bgCount = 420;
  const bgPos = new Float32Array(bgCount * 3);
  const bgCol = new Float32Array(bgCount * 3);
  const cMist = new THREE.Color('#747992');
  const cCrimson = new THREE.Color('#ff3b5c');

  for (let i = 0; i < bgCount; i += 1) {
    const t = (i / bgCount) * Math.PI * 2;
    const rad = 3.2 + ((i * 47) % 100) / 100 * 11.0;
    bgPos[i * 3] = Math.cos(t * 7.3) * rad;
    bgPos[i * 3 + 1] = (((i * 29) % 100) / 100 - 0.5) * 14.0;
    bgPos[i * 3 + 2] = -2.4 - ((i * 61) % 100) / 100 * 8.5;
    const isCrimson = i % 23 === 0;
    const col = isCrimson ? cCrimson : cMist;
    bgCol[i * 3] = col.r;
    bgCol[i * 3 + 1] = col.g;
    bgCol[i * 3 + 2] = col.b;
  }
  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  bgGeo.setAttribute('color', new THREE.BufferAttribute(bgCol, 3));
  const bgMat = new THREE.PointsMaterial({
    size: 0.14,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const bgStars = new THREE.Points(bgGeo, bgMat);
  scene.add(bgStars);

  // 7 True 3D Orbiting Skill Planets
  const orreryGroup = new THREE.Group();
  root.add(orreryGroup);

  const planetEntries = ORBIT_SKILLS.map((skill) => {
    const track = buildOrbitTrack(skill);
    orreryGroup.add(track.line);

    const tex = drawSkillBadgeTexture(skill);
    const spriteMat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    const baseScale = skill.core ? 0.86 : 0.72;
    sprite.scale.set(baseScale, baseScale, 1);
    sprite.userData = { skillId: skill.id, baseScale };
    orreryGroup.add(sprite);

    return { skill, track, sprite, baseScale };
  });

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(99, 99);
  const pointerPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pointerWorld = new THREE.Vector3();
  const localPointer = new THREE.Vector3(99, 99, 0);

  const state = {
    paused: Boolean(reducedMotion),
    selectedId: null,
    hoveredId: null,
    time: 0,
    scrollNorm: 0,
    smoothScroll: 0,
    scrollY: 0,
    dragRotY: 0,
    dragRotX: 0,
    targetDragY: 0,
    targetDragX: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    movedDist: 0,
    rafId: 0,
    lastNow: performance.now(),
    cachedHeroAnchor: { x: 1.85, y: 0, scale: 0.9, visH: 7.3 },
  };

  function updateScrollTarget() {
    state.scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scrollNorm = Math.max(0, Math.min(1, state.scrollY / maxScroll));
  }

  // Cache stage screen coordinates only on resize (never inside RAF) to prevent layout thrashing.
  function cacheHeroAnchor() {
    const vFovRad = (camera.fov * Math.PI) / 180;
    const visH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
    const visW = visH * camera.aspect;

    if (interactionLayer) {
      const rect = interactionLayer.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const docTop = rect.top + window.scrollY;
        const cx = rect.left + rect.width * 0.5;
        const cyDoc = docTop + rect.height * 0.5;
        const worldX = ((cx / window.innerWidth) - 0.5) * visW;
        const worldYAtTop = (0.5 - (cyDoc / window.innerHeight)) * visH;
        const fitPx = Math.min(rect.width, rect.height);
        const worldSpan = (fitPx / window.innerHeight) * visH;
        const fitScale = Math.max(0.46, Math.min(1.16, worldSpan / 6.0));
        state.cachedHeroAnchor = { x: worldX, y: worldYAtTop, scale: fitScale, visH };
        return;
      }
    }
    state.cachedHeroAnchor = { x: window.innerWidth >= 980 ? 1.85 : 0, y: 0, scale: 0.9, visH };
  }

  function getLiveHeroAnchor() {
    const a = state.cachedHeroAnchor;
    const scrollWorldShift = (state.scrollY / Math.max(1, window.innerHeight)) * a.visH;
    return { x: a.x, y: a.y + scrollWorldShift, scale: a.scale };
  }

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const dpr = getDpr();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    emblemUniforms.uPixelRatio.value = dpr;
    updateScrollTarget();
    cacheHeroAnchor();
  }

  function updatePointer(clientX, clientY) {
    pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
  }

  function hitPlanet(clientX, clientY) {
    updatePointer(clientX, clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(planetEntries.map((p) => p.sprite), false);
    return hits.length > 0 ? hits[0].object.userData.skillId : null;
  }

  if (interactionLayer) {
    interactionLayer.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.movedDist = 0;
    });

    interactionLayer.addEventListener('pointermove', (e) => {
      const hit = hitPlanet(e.clientX, e.clientY);
      state.hoveredId = hit;
      interactionLayer.style.cursor = hit ? 'pointer' : state.dragging ? 'grabbing' : 'grab';
    });

    interactionLayer.addEventListener('pointerleave', () => {
      state.hoveredId = null;
      if (!state.dragging) interactionLayer.style.cursor = 'grab';
    });

    interactionLayer.addEventListener('click', (e) => {
      if (state.movedDist > 8) return;
      const hit = hitPlanet(e.clientX, e.clientY);
      if (hit) {
        state.selectedId = state.selectedId === hit ? null : hit;
        onSelectSkill(state.selectedId);
      }
    });
  }

  window.addEventListener('pointermove', (e) => {
    updatePointer(e.clientX, e.clientY);
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.movedDist += Math.hypot(dx, dy);
    state.targetDragY = Math.max(-1.25, Math.min(1.25, state.targetDragY + dx * 0.0065));
    state.targetDragX = Math.max(-0.75, Math.min(0.75, state.targetDragX + dy * 0.0065));
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', onResize);
  onResize();

  // Snap initial position immediately to hero anchor so frame 1 is exact.
  const initAnchor = getLiveHeroAnchor();
  root.position.set(initAnchor.x, initAnchor.y, 0);
  root.scale.setScalar(initAnchor.scale);

  const tempVec = new THREE.Vector3();

  function tick(now) {
    const dt = Math.min((now - state.lastNow) / 1000, 0.05);
    state.lastNow = now;

    if (!state.paused) {
      state.time += dt;
    }

    emblemUniforms.uTime.value = state.time;

    // Frame-rate independent exponential smoothing for 60Hz-144Hz displays.
    const smooth = (speed) => 1 - Math.exp(-dt * speed);
    state.smoothScroll += (state.scrollNorm - state.smoothScroll) * smooth(7.5);
    const s = state.smoothScroll;
    const anchor = getLiveHeroAnchor();
    const isDesktop = window.innerWidth >= 980;

    let targetX = anchor.x;
    let targetY = anchor.y;
    let targetZ = 0;
    let targetScale = anchor.scale;
    let targetDisperse = 0;
    let targetOpacity = 1.0;
    let scrollRotY = 0;
    let scrollRotX = 0;
    let planetOpacity = 1.0;

    if (s < 0.12) {
      targetX = anchor.x;
      targetY = anchor.y;
      targetZ = 0;
      targetOpacity = 1.0;
      planetOpacity = 1.0;
    } else if (s < 0.84) {
      const k = (s - 0.12) / 0.72;
      targetX = 0;
      targetY = -0.15;
      targetZ = -1.15;
      targetScale = isDesktop ? 1.02 : 0.7;
      targetDisperse = 0.04 + Math.sin(k * Math.PI) * 0.12;
      targetOpacity = 0.56;
      scrollRotY = Math.sin(k * Math.PI * 2) * 0.36;
      scrollRotX = Math.sin(k * Math.PI * 2) * 0.14;
      planetOpacity = 0.52;
    } else {
      const k = (s - 0.84) / 0.16;
      targetX = 0;
      targetY = -0.05;
      targetZ = -1.15 + k * 0.45;
      targetScale = isDesktop ? 1.0 : 0.68;
      targetDisperse = 0.04 * (1 - k);
      targetOpacity = 0.56 + k * 0.16;
      scrollRotY = (1 - k) * 0.18;
      planetOpacity = 0.52 + k * 0.18;
    }

    const follow = smooth(s < 0.12 ? 12 : 5.5);
    root.position.x += (targetX - root.position.x) * follow;
    root.position.y += (targetY - root.position.y) * follow;
    root.position.z += (targetZ - root.position.z) * follow;
    const curScale = root.scale.x + (targetScale - root.scale.x) * follow;
    root.scale.setScalar(curScale);

    const fade = smooth(6);
    emblemUniforms.uDisperse.value += (targetDisperse - emblemUniforms.uDisperse.value) * fade;
    emblemUniforms.uOpacity.value += (targetOpacity - emblemUniforms.uOpacity.value) * fade;

    seal.ringMat.opacity = 0.28 * emblemUniforms.uOpacity.value;
    seal.triMat.opacity = 0.22 * emblemUniforms.uOpacity.value;
    seal.flareMat.opacity = 0.24 * emblemUniforms.uOpacity.value;

    const dragEase = smooth(8);
    state.dragRotY += (state.targetDragY - state.dragRotY) * dragEase;
    state.dragRotX += (state.targetDragX - state.dragRotX) * dragEase;
    const idleY = state.paused ? 0 : Math.sin(state.time * 0.38) * 0.18;
    const idleX = state.paused ? 0 : Math.cos(state.time * 0.28) * 0.07;
    const mouseTiltY = Number.isFinite(pointerNdc.x) && Math.abs(pointerNdc.x) <= 1 ? pointerNdc.x * 0.14 : 0;
    const mouseTiltX = Number.isFinite(pointerNdc.y) && Math.abs(pointerNdc.y) <= 1 ? -pointerNdc.y * 0.1 : 0;

    root.rotation.y = state.dragRotY + scrollRotY + idleY + mouseTiltY;
    root.rotation.x = state.dragRotX + scrollRotX + idleX + mouseTiltX;

    if (!state.paused) {
      seal.outerRing.rotation.z = state.time * 0.09;
      seal.triangle.rotation.z = -state.time * 0.065;
      bgStars.rotation.y = state.time * 0.015;
    }

    if (Math.abs(pointerNdc.x) <= 1 && Math.abs(pointerNdc.y) <= 1 && s < 0.22) {
      raycaster.setFromCamera(pointerNdc, camera);
      pointerPlane.constant = -root.position.z;
      if (raycaster.ray.intersectPlane(pointerPlane, pointerWorld)) {
        localPointer.copy(pointerWorld);
        root.worldToLocal(localPointer);
        emblemUniforms.uPointer.value.lerp(localPointer, smooth(12));
      }
    } else {
      emblemUniforms.uPointer.value.set(99, 99, 0);
    }

    const planetScaleEase = smooth(10);
    for (const entry of planetEntries) {
      const { skill, track, sprite, baseScale } = entry;
      const angle = skill.phase + state.time * skill.speed;
      tempVec.set(Math.cos(angle) * skill.radius, 0, Math.sin(angle) * skill.radius).applyEuler(track.euler);
      sprite.position.copy(tempVec);

      const active = state.selectedId === skill.id || state.hoveredId === skill.id;
      const desiredScale = active ? baseScale * 1.24 : baseScale;
      const nextS = sprite.scale.x + (desiredScale - sprite.scale.x) * planetScaleEase;
      sprite.scale.set(nextS, nextS, 1);

      const depthBoost = tempVec.z < 0 ? 0.64 : 1.0;
      sprite.material.opacity = (active ? 1.0 : depthBoost) * planetOpacity;
      track.material.opacity = (active ? 0.68 : skill.core ? 0.26 : 0.12) * planetOpacity;
      track.material.color.setHex(active ? 0xffb829 : skill.core ? 0xa98bff : 0x7c8098);
    }

    renderer.render(scene, camera);
    state.rafId = requestAnimationFrame(tick);
  }

  state.rafId = requestAnimationFrame(tick);

  return {
    setPaused(paused) {
      state.paused = Boolean(paused);
    },
    isPaused() {
      return state.paused;
    },
    selectSkill(id) {
      state.selectedId = id;
    },
    highlightSkill(id) {
      state.hoveredId = id;
    },
    resetView() {
      state.targetDragY = 0;
      state.targetDragX = 0;
    },
    destroy() {
      cancelAnimationFrame(state.rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    },
  };
}

// Mini interactive 3D studio viewport inside the 3D Design Commissions card.
export function initMiniStudioViewport({ canvas, reducedMotion }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 50);
  camera.position.set(0, 0.55, 4.3);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(3, 4, 4);
  scene.add(keyLight);

  const rimViolet = new THREE.PointLight(0x8052ff, 8.0, 12);
  rimViolet.position.set(-3, 1.5, -2);
  scene.add(rimViolet);

  const rimGold = new THREE.PointLight(0xffb829, 5.5, 12);
  rimGold.position.set(2.5, -1.5, 2.5);
  scene.add(rimGold);

  scene.add(new THREE.AmbientLight(0x3a3d52, 0.9));

  const artifact = new THREE.Group();
  scene.add(artifact);

  const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
  const ringGeo = new THREE.TorusGeometry(1.38, 0.045, 14, 64);
  const innerRingGeo = new THREE.TorusGeometry(1.12, 0.025, 12, 48);

  const sefirahMat = new THREE.MeshStandardMaterial({
    color: 0x171525,
    metalness: 0.82,
    roughness: 0.22,
    emissive: 0x261459,
    emissiveIntensity: 0.55,
    flatShading: true,
  });
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0xa6aab8,
    metalness: 0.12,
    roughness: 0.52,
    flatShading: true,
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xffb829,
    wireframe: true,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffb829,
    metalness: 0.88,
    roughness: 0.22,
  });

  const coreMesh = new THREE.Mesh(coreGeo, sefirahMat);
  const edgeOverlay = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreGeo),
    new THREE.LineBasicMaterial({ color: 0xa98bff, transparent: true, opacity: 0.45 })
  );
  coreMesh.add(edgeOverlay);

  const outerRingMesh = new THREE.Mesh(ringGeo, goldMat);
  const innerRingMesh = new THREE.Mesh(innerRingGeo, sefirahMat);
  outerRingMesh.rotation.x = Math.PI * 0.34;
  innerRingMesh.rotation.y = Math.PI * 0.4;
  innerRingMesh.rotation.x = -Math.PI * 0.24;

  artifact.add(coreMesh, outerRingMesh, innerRingMesh);

  const grid = new THREE.GridHelper(6, 12, 0x8052ff, 0x232433);
  grid.position.y = -1.35;
  scene.add(grid);

  const state = {
    mode: 'sefirah',
    paused: Boolean(reducedMotion),
    inView: true,
    dragging: false,
    lastX: 0,
    rotY: 0.4,
    rafId: 0,
    lastNow: performance.now(),
  };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(rect.width, rect.height, false);
  }

  // Pause rendering automatically while scrolled offscreen to keep GPU budget free.
  let viewObserver = null;
  if ('IntersectionObserver' in window) {
    viewObserver = new IntersectionObserver(
      (entries) => {
        state.inView = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    viewObserver.observe(canvas);
  }

  function setMode(mode) {
    state.mode = mode;
    if (mode === 'wireframe') {
      coreMesh.material = wireMat;
      outerRingMesh.material = wireMat;
      innerRingMesh.material = wireMat;
      edgeOverlay.visible = false;
    } else if (mode === 'solid') {
      coreMesh.material = solidMat;
      outerRingMesh.material = solidMat;
      innerRingMesh.material = solidMat;
      edgeOverlay.visible = false;
    } else {
      coreMesh.material = sefirahMat;
      outerRingMesh.material = goldMat;
      innerRingMesh.material = sefirahMat;
      edgeOverlay.visible = true;
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
  });

  window.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    state.lastX = e.clientX;
    state.rotY += dx * 0.012;
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  window.addEventListener('resize', resize);
  resize();

  function animate(now) {
    const dt = Math.min((now - state.lastNow) / 1000, 0.05);
    state.lastNow = now;
    if (state.inView) {
      if (!state.paused && !state.dragging) {
        state.rotY += dt * 0.45;
        outerRingMesh.rotation.z += dt * 0.35;
        innerRingMesh.rotation.z -= dt * 0.28;
      }
      artifact.rotation.y = state.rotY;
      renderer.render(scene, camera);
    }
    state.rafId = requestAnimationFrame(animate);
  }

  state.rafId = requestAnimationFrame(animate);

  return {
    setMode,
    setPaused(paused) {
      state.paused = Boolean(paused);
    },
    destroy() {
      cancelAnimationFrame(state.rafId);
      if (viewObserver) viewObserver.disconnect();
      window.removeEventListener('resize', resize);
      renderer.dispose();
    },
  };
}
