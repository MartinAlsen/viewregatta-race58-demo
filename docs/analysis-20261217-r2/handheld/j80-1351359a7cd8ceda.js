import {readPackedJ80} from 'https://martinalsen.github.io/viewregatta-race58-demo/analysis-20261217-r2/handheld/j80-packed-bdec9b56d5208393.js';
import {drawGsysBowFields, J80_HULL_PAINT_REVISION} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/j80_hull_paint.js';
import * as THREE from 'three';
import {currentPerformanceProfile} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/performance-profile.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
// Version the immutable geometry contract as well as this module.  A scene revision alone does
// not invalidate a module it imports, which previously let a refreshed render retain an older,
// visibly stretched boat from the browser module cache.
import { J80_CFG, J80_GEOMETRY } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/j80-config.js?v=20260903-visual-master-lock-19';
import { drawBibVest, drawFlag, onBibsReady } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/flags.js?v=20260909-team-display-aliases-3';   // the crew wear the nation race bib on their vests
import { J80_PHONE_FRAME_PROOF, phoneFrameVisualTransform } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/j80_visual_transform.js';
import { jibCentrelineAngle } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/jib-trim.js?v=20260811-centred-jib-1';

// J/80 broadcast boat = the imported photoreal model (assets/j80/), used AS-IS with its own
// textures/livery. Loaded once and cloned per boat (shared geometry + materials). The hull is a
// static mesh; on top of it the main + jib swing/sheet (setMainSailAngle / setJibAngle), the boat
// heels (setHeelAngle), and the sail CLOTH deforms in a vertex shader — bellying when powered and
// fluttering when luffing (setSailDynamics) — so the rig looks alive rather than rigid.
// API: { group, labelY, setHeading, setHeelAngle, setTrimAngle, setMainSailAngle, setJibAngle, setSailDynamics,
//        setSailsVisible, setSpinnaker, setRudderAngle }.

export { J80_CFG, J80_GEOMETRY };          // re-exported from j80-config.js (single source of truth)

// --- Sail-cloth deform tuning (consumed by the vertex shader injected into the sail material) ---
const CAMBER_FRAC = 0.08;   // modest powered-sail draft applied without changing the sail plan
const FLAP_FRAC   = 0.10;   // flap amplitude at the leech as a fraction of chord
const SAIL_TWIST_DEG = 12;  // restrained leech twist bottom→top, opening to leeward at the head
const CAMBER_SIDE = 1;      // flip to -1 if the belly bulges to WINDWARD instead of leeward
const FLAP_WAVES  = 6.0;    // spatial flutter waves from luff → leech
const FLAP_FREQ   = 7.0;    // temporal flutter rate (higher = faster shaking)
const FLAP_SKEW   = 2.5;    // span-wise phase skew → a diagonal ripple rather than a flat curtain
// The imported hull's boot stripe sits high relative to its visible topsides.  Its class-like
// waterline needs this downward correction so the hull meets, rather than floats above, the sea.
const J80_WATERLINE_SINK_M = 0.32;

const ASSET = new URL('assets/j80/', document.baseURI).href;   // resolves relative to this module
const P = 'J-80_';

// Clip the boat at the water surface (world y = 0, where the overlays live): keeps everything at or
// above the surface and discards what's below — so the submerged keel/hull is never drawn even when
// the scene's photoreal water doesn't occlude it. Requires renderer.localClippingEnabled = true.
const WATER_CLIP = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

function buildMaterials() {
  // Select the source before decoding. Resizing a 4K bitmap after load still spikes phone memory.
  const texturePath = currentPerformanceProfile('auto').id === 'light'
    ? new URL('assets/j80-mobile-fd0087754b030342/', import.meta.url).href : ASSET;
  const tl = new THREE.TextureLoader().setPath(texturePath);
  const tex = (f, srgb = false) => { const t = tl.load(f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const clip = [WATER_CLIP];
  const base = new THREE.MeshStandardMaterial({
    map: tex(P + 'base_D.tga.png', true), normalMap: tex(P + 'base_N.tga.png'),
    roughnessMap: tex(P + 'base_R.tga.png'), aoMap: tex(P + 'base_A.tga.png'), metalness: 0.0, roughness: 0.55,
    clippingPlanes: clip,
  });
  base.name = 'J_04580_base';                 // identified per boat for the livery shader clone
  const sails = new THREE.MeshStandardMaterial({
    map: tex(P + 'sail_D.tga.png', true), normalMap: tex(P + 'sail_N.tga.png'),
    roughnessMap: tex(P + 'sail_R.tga.png'), metalness: 0.0, roughness: 0.9, side: THREE.DoubleSide,
    clippingPlanes: clip,
  });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x1a2026, metalness: 0, roughness: 0.1, transmission: 0.5, transparent: true, opacity: 0.7, clippingPlanes: clip });
  return { J_04580_base: base, J_04580_sails: sails, Clear_Glass: glass, Dark_Glass: glass };
}

// Split the sail-material triangles into SEPARATE meshes by connected component (so the main, jib
// and spinnaker each become their own model that can be moved / hidden / swapped). Vertices are
// welded by position first (OBJLoader geometry is non-indexed, so coincident verts aren't shared),
// then triangles are grouped by component and each gets its own compact geometry. Empty if there
// is no sail material.
function splitSails(geo, sailIdx, material) {
  if (sailIdx < 0) return [];
  const posA = geo.attributes.position, norA = geo.attributes.normal, uvA = geo.attributes.uv;
  const index = geo.index;
  const groups = geo.groups.length ? geo.groups
    : [{ start: 0, count: (index ? index.count : posA.count), materialIndex: 0 }];
  const tris = [];   // each = [vi0, vi1, vi2] vertex refs into the attributes
  for (const g of groups) {
    if (g.materialIndex !== sailIdx) continue;
    for (let k = g.start; k + 2 < g.start + g.count; k += 3)
      tris.push(index ? [index.getX(k), index.getX(k + 1), index.getX(k + 2)] : [k, k + 1, k + 2]);
  }
  if (!tris.length) return [];

  // canonical vertex id by quantized position (welds duplicated/coincident verts) + union-find
  const v = new THREE.Vector3(), key2id = new Map(), canon = new Map(), parent = [];
  const Q = 1e3;
  const cid = (vi) => {
    if (canon.has(vi)) return canon.get(vi);
    v.fromBufferAttribute(posA, vi);
    const key = `${Math.round(v.x * Q)},${Math.round(v.y * Q)},${Math.round(v.z * Q)}`;
    let id = key2id.get(key);
    if (id === undefined) { id = parent.length; key2id.set(key, id); parent.push(id); }
    canon.set(vi, id); return id;
  };
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a, b) => { parent[find(a)] = find(b); };
  const triC = tris.map(([a, b, c]) => [cid(a), cid(b), cid(c)]);
  triC.forEach(([a, b, c]) => { union(a, b); union(b, c); });

  const buckets = new Map();
  tris.forEach((t, i) => { const r = find(triC[i][0]); let arr = buckets.get(r); if (!arr) buckets.set(r, arr = []); arr.push(t); });

  const meshes = [];
  for (const ts of buckets.values()) {
    const n = ts.length * 3;
    const p = new Float32Array(n * 3), no = norA ? new Float32Array(n * 3) : null, uv = uvA ? new Float32Array(n * 2) : null;
    let o = 0;
    for (const t of ts) for (const vi of t) {
      p[o * 3] = posA.getX(vi); p[o * 3 + 1] = posA.getY(vi); p[o * 3 + 2] = posA.getZ(vi);
      if (no) { no[o * 3] = norA.getX(vi); no[o * 3 + 1] = norA.getY(vi); no[o * 3 + 2] = norA.getZ(vi); }
      if (uv) { uv[o * 2] = uvA.getX(vi); uv[o * 2 + 1] = uvA.getY(vi); }
      o++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    if (no) g.setAttribute('normal', new THREE.BufferAttribute(no, 3)); else g.computeVertexNormals();
    if (uv) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.computeBoundingSphere();
    const sm = new THREE.Mesh(g, material); sm.userData.isSail = true;   // tag for per-team colouring
    meshes.push(sm);
  }
  return meshes;
}

// How far DOWN the sail to drop the number from its default ~40 %-up spot, in real metres. Lower =
// wider cloth, so two-digit numbers clear the taper near the head. `scale` (local units → metres)
// converts it, since the anchor lives in the mesh's UNSCALED local frame.
const NUMBER_DROP_M = 1.5;

// Where to put the sail number on a sail: the lower-middle of the cloth, with the in-plane axes
// (foot direction `f`, up toward the head `u`) and the surface normal `n`. Stored as plain arrays so
// it survives the per-boat clone. `keyPoints` gives head/foreFoot/aftFoot in the mesh's local frame;
// `scale` is the model's local→metre scale so the metre-based drop lands correctly whatever the units.
function numberAnchor(kp, scale = 1) {
  const midFoot = new THREE.Vector3().addVectors(kp.foreFoot, kp.aftFoot).multiplyScalar(0.5);
  const center = new THREE.Vector3().lerpVectors(midFoot, kp.head, 0.4);   // ~40 % up from the foot
  const f = new THREE.Vector3().subVectors(kp.aftFoot, kp.foreFoot).normalize();
  const up0 = new THREE.Vector3().subVectors(kp.head, midFoot).normalize();   // foot and head-dir aren't ⊥
  const n = new THREE.Vector3().crossVectors(f, up0).normalize();
  const u = new THREE.Vector3().crossVectors(n, f).normalize();               // re-orthogonalise → proper basis
  center.addScaledVector(u, -NUMBER_DROP_M / scale);                          // drop it 1.5 m so 2 digits fit
  const h = Math.min(2.2, Math.max(1.0, kp.head.distanceTo(midFoot) * 0.28));   // digit height (m)
  return { c: center.toArray(), f: f.toArray(), u: u.toArray(), n: n.toArray(), h };
}

// Tag a sail mesh's vertices with everything the deform shader needs (all in the mesh's LOCAL units,
// so the displacement scales with the model). Reuses the same head/tack/foot key points as the sail
// number anchor. Attributes:
//   aChord    0 at the luff (attached edge) → 1 at the leech (free edge)
//   aSpan     0 at the foot → 1 at the head
//   aDeformDir the bulge axis (surface normal), pre-flipped by CAMBER_SIDE
//   aCamberAmp precomputed belly envelope: parabolic across the chord, tapered toward head/foot
//   aFlapAmp   precomputed flutter envelope: grows toward the leech, tapered toward head/foot
function parameterizeSailCloth(mesh, kp) {
  const geo = mesh.geometry, p = geo.attributes.position, n = p.count;
  const midFoot = new THREE.Vector3().addVectors(kp.foreFoot, kp.aftFoot).multiplyScalar(0.5);
  const f = new THREE.Vector3().subVectors(kp.aftFoot, kp.foreFoot).normalize();   // luff→leech (chord)
  const up0 = new THREE.Vector3().subVectors(kp.head, midFoot).normalize();
  const nrm = new THREE.Vector3().crossVectors(f, up0).normalize();                // bulge axis
  const u = new THREE.Vector3().crossVectors(nrm, f).normalize();                  // foot→head
  const origin = kp.foreFoot;                                                      // luff at the foot
  const v = new THREE.Vector3();
  let cMin = Infinity, cMax = -Infinity, sMin = Infinity, sMax = -Infinity;
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).sub(origin);
    const c = v.dot(f), s = v.dot(u);
    if (c < cMin) cMin = c; if (c > cMax) cMax = c;
    if (s < sMin) sMin = s; if (s > sMax) sMax = s;
  }
  const chordLen = Math.max(1e-3, cMax - cMin), spanLen = Math.max(1e-3, sMax - sMin);
  const aChord = new Float32Array(n), aSpan = new Float32Array(n);
  const aDir = new Float32Array(n * 3), aChordDir = new Float32Array(n * 3), aSpanDir = new Float32Array(n * 3);
  const aCam = new Float32Array(n), aFlap = new Float32Array(n);
  const aTw = new Float32Array(n);
  const dir = nrm.clone().multiplyScalar(CAMBER_SIDE);
  const twist = Math.sin((SAIL_TWIST_DEG * Math.PI) / 180);
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).sub(origin);
    const ch = (v.dot(f) - cMin) / chordLen;
    const sp = (v.dot(u) - sMin) / spanLen;
    aChord[i] = ch; aSpan[i] = sp;
    aDir[i * 3] = dir.x; aDir[i * 3 + 1] = dir.y; aDir[i * 3 + 2] = dir.z;
    aChordDir[i * 3] = f.x; aChordDir[i * 3 + 1] = f.y; aChordDir[i * 3 + 2] = f.z;
    aSpanDir[i * 3] = u.x; aSpanDir[i * 3 + 1] = u.y; aSpanDir[i * 3 + 2] = u.z;
    const spanTaper = 0.35 + 0.65 * Math.sin(Math.PI * sp);
    aCam[i]  = CAMBER_FRAC * chordLen * Math.sin(Math.PI * ch) * (0.4 + 0.6 * Math.sin(Math.PI * sp));
    aFlap[i] = FLAP_FRAC   * chordLen * ch * spanTaper;
    // leech TWIST envelope: a rotation about the luff growing with span — the leech falls off to
    // leeward by ~SAIL_TWIST_DEG at the head (multiplied by aSpan in the shader)
    aTw[i]   = twist * chordLen * ch;
  }
  geo.setAttribute('aChord', new THREE.BufferAttribute(aChord, 1));
  geo.setAttribute('aSpan', new THREE.BufferAttribute(aSpan, 1));
  geo.setAttribute('aDeformDir', new THREE.BufferAttribute(aDir, 3));
  geo.setAttribute('aChordDir', new THREE.BufferAttribute(aChordDir, 3));
  geo.setAttribute('aSpanDir', new THREE.BufferAttribute(aSpanDir, 3));
  geo.setAttribute('aCamberAmp', new THREE.BufferAttribute(aCam, 1));
  geo.setAttribute('aFlapAmp', new THREE.BufferAttribute(aFlap, 1));
  geo.setAttribute('aTwistAmp', new THREE.BufferAttribute(aTw, 1));
  geo.userData.clothDims = { chordLen, spanLen };   // physical proportions, for un-stretched numbers
  // The imported sail's own outline is authoritative.  It is intentionally never rebuilt or
  // expanded here: the broadcast deformation may add a small fair draft, but cannot alter the
  // J/80's designed leech, foot or head profile.
  geo.setAttribute('aChordRow', new THREE.BufferAttribute(aChord.slice(), 1));
  pinSailAttachments(geo, chordLen, twist);
}

// EDGE-RELATIVE chord per vertex (aChordRow): 0 exactly on the luff edge of the cloth at that
// height, 1 exactly on the leech edge — the sail-shape-aware coordinate the artwork mapping
// uses, so a drawing's contour can be fitted to the cloth row by row.
function bakeRowChord(geo) {
  const ch = geo.attributes.aChord, sp = geo.attributes.aSpan, n = ch.count;
  const NB = 48, mn = new Array(NB).fill(Infinity), mx = new Array(NB).fill(-Infinity);
  for (let i = 0; i < n; i++) {
    const b = Math.max(0, Math.min(NB - 1, Math.floor(sp.getX(i) * NB)));
    const c = ch.getX(i);
    if (c < mn[b]) mn[b] = c;
    if (c > mx[b]) mx[b] = c;
  }
  for (let b = 1; b < NB; b++) if (mn[b] === Infinity) { mn[b] = mn[b - 1]; mx[b] = mx[b - 1]; }
  for (let b = NB - 2; b >= 0; b--) if (mn[b] === Infinity) { mn[b] = mn[b + 1]; mx[b] = mx[b + 1]; }
  const rc = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const s = sp.getX(i) * NB - 0.5;
    const b0 = Math.max(0, Math.min(NB - 1, Math.floor(s))), b1 = Math.min(NB - 1, b0 + 1);
    const t = Math.max(0, Math.min(1, s - b0));
    const lo = mn[b0] + (mn[b1] - mn[b0]) * t, hi = mx[b0] + (mx[b1] - mx[b0]) * t;
    rc[i] = hi - lo < 0.02 ? 0.5 : Math.max(0, Math.min(1, (ch.getX(i) - lo) / (hi - lo)));
  }
  geo.setAttribute('aChordRow', new THREE.BufferAttribute(rc, 1));
}

// Cloth belongs to the rig along its luff: the jib is sewn around the forestay and the main is in
// the mast track. The first deformation pass used a global chord coordinate, which is skewed on a
// triangular sail. At the head and tack that can give a non-zero belly displacement even after the
// physical sail mesh has been placed exactly on its mast/stay fittings. Use the local row chord for
// the deformation envelope and hard-pin the luff plus the head and tack. The leech remains free to
// fill, flutter and twist, so this corrects the attachment without making the sail look rigid.
function pinSailAttachments(geo, chordLen, twist) {
  const row = geo.attributes.aChordRow, span = geo.attributes.aSpan;
  const cam = geo.attributes.aCamberAmp, flap = geo.attributes.aFlapAmp, tw = geo.attributes.aTwistAmp;
  if (!row || !span || !cam || !flap || !tw) return;
  for (let i = 0; i < row.count; i++) {
    const c = Math.max(0, Math.min(1, row.getX(i)));
    const s = Math.max(0, Math.min(1, span.getX(i)));
    const spanTaper = 0.35 + 0.65 * Math.sin(Math.PI * s);
    cam.setX(i, CAMBER_FRAC * chordLen * Math.sin(Math.PI * c) * (0.4 + 0.6 * Math.sin(Math.PI * s)));
    flap.setX(i, FLAP_FRAC * chordLen * c * spanTaper);
    tw.setX(i, twist * chordLen * c);
    // Exact attachment points cannot lift off the hardware. A narrow tolerance also absorbs the
    // duplicated/coarsely triangulated edge vertices in imported sail meshes.
    if (c <= 0.04 || s <= 0.025 || s >= 0.975) {
      cam.setX(i, 0); flap.setX(i, 0); tw.setX(i, 0);
    }
  }
  cam.needsUpdate = flap.needsUpdate = tw.needsUpdate = true;
}

// Chord/span coordinates ONLY (no deform envelopes) — for sails that must stay rigid (the
// spinnaker) but still carry shader-projected graphics like the sail number.
function ensureChordSpan(mesh, kp) {
  const geo = mesh.geometry;
  if (geo.attributes.aChord) return;
  const p = geo.attributes.position, n = p.count;
  const midFoot = new THREE.Vector3().addVectors(kp.foreFoot, kp.aftFoot).multiplyScalar(0.5);
  const f = new THREE.Vector3().subVectors(kp.aftFoot, kp.foreFoot).normalize();
  const up0 = new THREE.Vector3().subVectors(kp.head, midFoot).normalize();
  const nrm = new THREE.Vector3().crossVectors(f, up0).normalize();
  const u = new THREE.Vector3().crossVectors(nrm, f).normalize();
  const origin = kp.foreFoot, v = new THREE.Vector3();
  let cMin = Infinity, cMax = -Infinity, sMin = Infinity, sMax = -Infinity;
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).sub(origin);
    const c = v.dot(f), s = v.dot(u);
    if (c < cMin) cMin = c; if (c > cMax) cMax = c;
    if (s < sMin) sMin = s; if (s > sMax) sMax = s;
  }
  const chordLen = Math.max(1e-3, cMax - cMin), spanLen = Math.max(1e-3, sMax - sMin);
  const aChord = new Float32Array(n), aSpan = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).sub(origin);
    aChord[i] = (v.dot(f) - cMin) / chordLen;
    aSpan[i] = (v.dot(u) - sMin) / spanLen;
  }
  geo.setAttribute('aChord', new THREE.BufferAttribute(aChord, 1));
  geo.setAttribute('aSpan', new THREE.BufferAttribute(aSpan, 1));
  geo.userData.clothDims = { chordLen, spanLen };
  bakeRowChord(geo);
}

// Per-boat sail material that deforms the cloth in the vertex shader. Clones the shared sail material
// (so each boat owns independent uniforms) and injects a belly (uFill) + flutter (uLuff) on top of
// the existing trim rotation. Returns the material; its live uniforms are on userData.sailUniforms.
function makeSailDeformMaterial(srcMat, numOpts, art, clothDims = null, flagOpts = null) {
  const mat = srcMat.clone();
  // Three.js otherwise keys every material below from the source text of this one callback. That
  // text is identical for the number-only jib, the number+flag main and artwork variants even
  // though the callback emits different GLSL for each one. A cached number-only programme could
  // therefore be reused by a mainsail: its number remained visible while its national flag
  // vanished after a fresh load or race hand-over. Include the emitted feature set explicitly.
  const shaderFeatures = `n${numOpts ? 1 : 0}:a${art ? 1 : 0}:f${flagOpts ? 1 : 0}`;
  mat.customProgramCacheKey = () => `j80-sail-deform-v4:${shaderFeatures}`;
  const u = {
    uFill: { value: 1 }, uLuff: { value: 0 }, uCamberSign: { value: 1 },
    uTime: { value: 0 }, uPhase: { value: 0 },
    uChordSpan: { value: clothDims ? clothDims.chordLen / Math.max(1e-3, clothDims.spanLen) : 1 },
  };
  mat.userData.sailUniforms = u;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aChord; attribute float aSpan; attribute vec3 aDeformDir;
        attribute vec3 aChordDir; attribute vec3 aSpanDir;
        attribute float aCamberAmp; attribute float aFlapAmp; attribute float aTwistAmp;
        attribute float aChordRow;
        uniform float uFill; uniform float uLuff; uniform float uCamberSign;
        uniform float uTime; uniform float uPhase; uniform float uChordSpan;
        varying vec2 vSailCS; varying float vRowC;`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        // A displaced but unmodified normal still lights as a flat sheet.  Use the analytic
        // gradients of the camber/twist field, so panel highlights travel to leeward with each
        // tack or gybe and the belly reads from an ordinary broadcast camera angle.
        float profileSign = uFill * uCamberSign;
        float camberSpan = 0.4 + 0.6 * sin(PI * aSpan);
        float slopeChord = profileSign * (${CAMBER_FRAC.toFixed(3)} * PI * cos(PI * aChordRow) * camberSpan
          + ${Math.sin((SAIL_TWIST_DEG * Math.PI) / 180).toFixed(5)} * aSpan);
        float slopeSpan = profileSign * (${CAMBER_FRAC.toFixed(3)} * uChordSpan * sin(PI * aChordRow)
          * 0.6 * PI * cos(PI * aSpan)
          + ${Math.sin((SAIL_TWIST_DEG * Math.PI) / 180).toFixed(5)} * aChordRow * uChordSpan);
        objectNormal = normalize(aDeformDir - aChordDir * slopeChord - aSpanDir * slopeSpan);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vSailCS = vec2(aChord, aSpan);
        vRowC = aChordRow;
        float flap = aFlapAmp * sin(aChordRow * ${FLAP_WAVES.toFixed(1)} - uTime * ${FLAP_FREQ.toFixed(1)} + aSpan * ${FLAP_SKEW.toFixed(1)} + uPhase);
        transformed += aDeformDir * (uFill * uCamberSign * (aCamberAmp + aTwistAmp * aSpan) + uLuff * flap);`);
    if (numOpts || art || flagOpts) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vSailCS; varying float vRowC;
        ${numOpts ? 'uniform sampler2D uNum; uniform vec4 uNumBox;' : ''}
        ${flagOpts ? 'uniform sampler2D uFlag; uniform vec4 uFlagBox;' : ''}
        ${art ? 'uniform sampler2D uArt; uniform float uArtOn; uniform vec4 uArtBox; uniform float uArtFlip; uniform sampler2D uArtEdges; uniform vec3 uArtCorn;' : ''}`);
    }
    if (numOpts) {
      // SAIL NUMBER projected in the shader over a chord/span box: the digits ride ON the cloth
      // (they belly and flutter with it, and can never hang outside the sail). The imported J/80
      // mesh contains independently wound cloth faces, so gl_FrontFacing is not a reliable physical
      // side. Derive the on-screen handedness from the sail-coordinate gradients instead. This
      // mirrors only when the projected cloth basis is mirrored and keeps digits readable from both
      // sides, through every tack and camera angle.
      shader.uniforms.uNum = { value: numOpts.tex };
      shader.uniforms.uNumBox = { value: new THREE.Vector4(...numOpts.box) };
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          {
            vec2 nb = (vSailCS - uNumBox.xy) / (uNumBox.zw - uNumBox.xy);
            if (nb.x > 0.0 && nb.x < 1.0 && nb.y > 0.0 && nb.y < 1.0) {
              float numHand = dFdx(vSailCS.x) * dFdy(vSailCS.y)
                - dFdy(vSailCS.x) * dFdx(vSailCS.y);
              float uu = numHand < 0.0 ? 1.0 - nb.x : nb.x;
              vec4 nc = texture2D(uNum, vec2(uu, nb.y));
              diffuseColor.rgb = mix(diffuseColor.rgb, nc.rgb, nc.a);
            }
          }`);
    }
    if (flagOpts) {
      // A national flag is sewn onto the lower luff of the MAIN: 1.0 × 0.7 m in real-world
      // dimensions, just above the boom. Chord is measured from the sail's ACTUAL luff on each
      // row, not from the triangular mesh's global bounding box: otherwise the lower flag can land
      // outside the cloth after a fresh model load even though a centred mainsail number survives.
      // It is projected directly onto the cloth, so it keeps the sail's camber/twist and cannot
      // ever float beside it during a tack or gybe. It follows the same verified imported-mesh
      // handedness as the number so flags and approved identity artwork remain correctly oriented.
      shader.uniforms.uFlag = { value: flagOpts.tex };
      shader.uniforms.uFlagBox = { value: new THREE.Vector4(...flagOpts.box) };
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          {
            vec2 flagCS = vec2(vRowC, vSailCS.y);
            vec2 fb = (flagCS - uFlagBox.xy) / (uFlagBox.zw - uFlagBox.xy);
            if (fb.x > 0.0 && fb.x < 1.0 && fb.y > 0.0 && fb.y < 1.0) {
              float flagHand = dFdx(flagCS.x) * dFdy(flagCS.y)
                - dFdy(flagCS.x) * dFdx(flagCS.y);
              float fu = flagHand < 0.0 ? 1.0 - fb.x : fb.x;
              vec4 fc = texture2D(uFlag, vec2(fu, fb.y));
              diffuseColor.rgb = mix(diffuseColor.rgb, fc.rgb, fc.a);
            }
          }`);
    }
    if (art) {
      // Full-sail ARTWORK (a supplied sail-plan image) sampled over chord/span: image x maps
      // leech→luff (the drawing has the luff on the right), image y foot→head. gl_FrontFacing
      // mirrors it so logos read correctly from both sides. uArtOn flips to 1 only once the
      // image has actually loaded (a missing file must not paint the sail black). Inserted
      // BEFORE the number block above, so the number stays on top.
      shader.uniforms.uArt = { value: art.tex };
      shader.uniforms.uArtOn = art.on;
      shader.uniforms.uArtBox = art.box;
      shader.uniforms.uArtFlip = art.flip;
      shader.uniforms.uArtEdges = art.edges;
      shader.uniforms.uArtCorn = art.corn;
      // Corner-anchored artwork projection.  The fair cloth owns the outer silhouette; the
      // artwork only supplies surface graphics.  In particular, its internal numbers/seams/logos
      // must never be interpreted as a changing leech contour.
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          {
            // NO gl_FrontFacing here: a cloth point is the same physical point from both sides
            // (the window must not swap sides; logos reading mirrored through the cloth from the
            // back is exactly how a real sail behaves)
            float rcF = mix(vRowC, 1.0 - vRowC, uArtFlip);
            float yImg = mix(mix(uArtCorn.x, uArtCorn.y, rcF), uArtCorn.z, vSailCS.y);
            vec2 auv = uArtBox.xy + vec2(rcF, yImg) * uArtBox.zw;
            vec4 ac = texture2D(uArt, auv);
            diffuseColor.rgb = mix(diffuseColor.rgb, ac.rgb * diffuse, ac.a * uArtOn);
          }`);
    }
  };
  return mat;
}

// Hydrating a cloned J/80 paints its per-boat canvases and builds its independent sail materials.
// Once the shared template is warm, Promise callbacks for a whole new fleet otherwise run in one
// microtask checkpoint and can block the visible hand-over for hundreds of milliseconds. Live
// presentation hydrates one boat per animation frame; deterministic capture stays synchronous and
// waits for every model through RaceScene.worldReady(), exactly as before.
const _boatHydrationJobs = [];
let _boatHydrationFramePending = false;
function _runNextBoatHydration() {
  _boatHydrationFramePending = false;
  const job = _boatHydrationJobs.shift();
  if (job) job();
  if (_boatHydrationJobs.length) _scheduleBoatHydrationFrame();
}
function _scheduleBoatHydrationFrame() {
  if (_boatHydrationFramePending) return;
  _boatHydrationFramePending = true;
  requestAnimationFrame(_runNextBoatHydration);
}
function scheduleBoatHydration(job) {
  const capture = typeof location !== 'undefined'
    && new URLSearchParams(location.search).get('capture') === '1';
  if (capture || typeof requestAnimationFrame !== 'function') {
    job();
    return;
  }
  _boatHydrationJobs.push(job);
  _scheduleBoatHydrationFrame();
}

// Sail artwork (supplied sail-plan images), shared by the fleet and loaded lazily. `box` crops
// the drawing's white margins (a plain uniform — offset/repeat only applies to the built-in
// map, not custom samplers); `flipU` says the drawing has its LUFF on the right, so the chord
// axis must be reversed. The shared `on` flag stays 0 until the image is really there, so a
// missing file changes nothing.
const _sailArt = new Map();
function sailArt(file, box, flipU) {
  let entry = _sailArt.get(file);
  if (entry) return entry;
  const on = { value: 0 };
  // Per-row CONTOUR of the drawing (luff/leech x per height), scanned from the bitmap at load so
  // any sail plan presented on a white background fits the cloth without editing the image. A
  // 1×R lookup texture: r = left edge, g = right edge (both within the crop box). Starts as
  // full-width until the scan runs.
  const R = 256;
  const edgeData = new Uint8Array(R * 4);
  for (let r = 0; r < R; r++) { edgeData[r * 4] = 0; edgeData[r * 4 + 1] = 255; edgeData[r * 4 + 2] = 0; edgeData[r * 4 + 3] = 255; }
  const edgesTex = new THREE.DataTexture(edgeData, 1, R, THREE.RGBAFormat);
  edgesTex.magFilter = edgesTex.minFilter = THREE.LinearFilter;
  edgesTex.needsUpdate = true;
  entry = {
    on,
    box: { value: new THREE.Vector4(...box) },
    flip: { value: flipU ? 1 : 0 },
    edges: { value: edgesTex },
    corn: { value: new THREE.Vector3(0, 0, 1) },   // v of: left-half bottom corner, right-half bottom corner, head
    tex: new THREE.TextureLoader().setPath(ASSET).load(file,
      (t) => {
        t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
        const img = t.image, W2 = 256;
        const cnv = document.createElement('canvas'); cnv.width = W2; cnv.height = R;
        const g2 = cnv.getContext('2d', { willReadFrequently: true });
        // draw ONLY the crop box (marks outside it can't corrupt the fit); note v is flipped
        g2.drawImage(img,
          box[0] * img.width, (1 - box[1] - box[3]) * img.height, box[2] * img.width, box[3] * img.height,
          0, 0, W2, R);
        const px = g2.getImageData(0, 0, W2, R).data;
        const isContent = (x, iy) => {
          const k = (iy * W2 + x) * 4;
          return px[k + 3] > 40 && (px[k] + px[k + 1] + px[k + 2]) < 735;
        };
        let last0 = 0, last1 = 255;
        for (let row = 0; row < R; row++) {
          const iy = R - 1 - row;                             // data row 0 = foot = image bottom
          let x0 = -1, x1 = -1;
          for (let x = 0; x < W2; x++) if (isContent(x, iy)) { if (x0 < 0) x0 = x; x1 = x; }
          if (x0 < 0) { x0 = last0; x1 = last1; } else { last0 = x0; last1 = x1; }
          edgeData[row * 4] = Math.round((x0 / (W2 - 1)) * 255);
          edgeData[row * 4 + 1] = Math.round((x1 / (W2 - 1)) * 255);
        }
        edgesTex.needsUpdate = true;
        // CORNERS: head = topmost content; tack/clew = the bottom-most content point in each
        // horizontal half. The cloth's corners are mapped exactly onto these, and its foot line
        // follows the (possibly sloping) tack→clew line — so the whole drawing shows with no
        // dead background areas, and the corner reinforcements land in the sail's corners.
        let vHead = 1, vL = 0, vR = 0;
        outerH: for (let iy = 0; iy < R; iy++)
          for (let x = 0; x < W2; x++) if (isContent(x, iy)) { vHead = (R - 1 - iy) / (R - 1); break outerH; }
        outerL: for (let iy = R - 1; iy >= 0; iy--)
          for (let x = 0; x < W2 / 2; x++) if (isContent(x, iy)) { vL = (R - 1 - iy) / (R - 1); break outerL; }
        outerR: for (let iy = R - 1; iy >= 0; iy--)
          for (let x = Math.floor(W2 / 2); x < W2; x++) if (isContent(x, iy)) { vR = (R - 1 - iy) / (R - 1); break outerR; }
        entry.corn.value.set(vL, vR, vHead);
        on.value = 1;
      },
      undefined,
      () => { on.value = 0; console.log(`[j80] ${file} not found — plain cloth`); }),
  };
  _sailArt.set(file, entry);
  return entry;
}

// Sail number on a transparent canvas.  The jib uses the high-contrast white version; the main
// uses black digits, matching the physical TRWC sail plan.  Returns the texture and its
// width/height aspect so one- and two-digit numbers remain un-stretched.
function sailNumberTexture(num, { dark = false } = {}) {
  const s = String(num);
  const probe = document.createElement('canvas').getContext('2d');
  probe.font = 'bold 240px Arial';
  const w = Math.max(200, Math.ceil(probe.measureText(s).width) + 70), h = 300;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.font = 'bold 240px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.lineWidth = 12;
  x.strokeStyle = dark ? 'rgba(255,255,255,0.78)' : 'rgba(18,18,20,0.92)';
  x.strokeText(s, w / 2, h / 2 + 6);
  x.fillStyle = dark ? '#101217' : '#ffffff';
  x.fillText(s, w / 2, h / 2 + 6);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { tex: t, aspect: w / h };
}

// A full-size event identity or national flag for the mainsail. The event may supply approved
// artwork; without it the generic renderer draws the national flag. The physical projection below
// is 1.0 × 0.7 m and the canvas stays large enough for close drone and cockpit views.
const _sailFlags = new Map();
function sailFlagTexture(code, identityStreamer = null) {
  if (!code) return null;
  const asset = identityStreamer?.asset || null;
  const aspect = Number(identityStreamer?.aspect) > 0 ? Number(identityStreamer.aspect) : (600 / 420);
  const key = `${code}|${asset || ''}|${aspect}`;
  let out = _sailFlags.get(key);
  if (out) return out;
  const c = document.createElement('canvas'); c.height = 420; c.width = Math.max(1, Math.round(c.height * aspect));
  drawFlag(c.getContext('2d'), code, 0, 0, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  out = { tex, aspect: c.width / c.height };
  _sailFlags.set(key, out);
  if (asset && typeof Image !== 'undefined') {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      const g = c.getContext('2d');
      g.clearRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      tex.needsUpdate = true;
    };
    img.onerror = () => { /* retain the generic national flag fallback */ };
    img.src = new URL(`assets/${asset}`, document.baseURI).href;
  }
  return out;
}

// Key points of a sail mesh (in its local frame): head (top), tack (forwardmost), and the foot
// corners foreFoot (gooseneck, forward-low) / aftFoot (clew, aft-low). `bowAtMin` says which z is
// forward.
function keyPoints(mesh, bowAtMin) {
  const p = mesh.geometry.attributes.position, v = new THREE.Vector3();
  let minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < minY) minY = y; if (y > maxY) maxY = y; }
  const footThr = minY + 0.18 * (maxY - minY);
  const fwd = (z, best) => (bowAtMin ? z < best : z > best);
  const aft = (z, best) => (bowAtMin ? z > best : z < best);
  let head = new THREE.Vector3(), hy = -Infinity;
  let tack = new THREE.Vector3(), tz = bowAtMin ? Infinity : -Infinity;
  let foreFoot = new THREE.Vector3(), gz = bowAtMin ? Infinity : -Infinity;
  let aftFoot = new THREE.Vector3(), cz = bowAtMin ? -Infinity : Infinity;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    if (v.y > hy) { hy = v.y; head.copy(v); }
    if (fwd(v.z, tz)) { tz = v.z; tack.copy(v); }
    if (v.y <= footThr) {
      if (fwd(v.z, gz)) { gz = v.z; foreFoot.copy(v); }
      if (aft(v.z, cz)) { cz = v.z; aftFoot.copy(v); }
    }
  }
  return { head, tack, foreFoot, aftFoot };
}

// Pull a part out of the hull mesh: base-material triangles whose CENTROID passes `test(centroid,
// triangleVertexIndexes, positionAttribute)`. It rebuilds the hull geometry without the matching
// triangles (preserving its material groups) and returns the extracted part as its own mesh
// (sharing the base material), or null if none matched. Used to lift the boom (so it swings with
// the main) and the bowsprit (so it can be retracted) off the static hull.
function extractBase(hullMesh, baseMatIdx, test) {
  const geo = hullMesh.geometry;
  const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, uv2 = geo.attributes.uv2;
  const groups = geo.groups.length ? geo.groups : [{ start: 0, count: pos.count, materialIndex: 0 }];
  const cen = new THREE.Vector3();
  const keepByMat = new Map(), take = [];
  for (const g of groups) for (let k = g.start; k + 2 < g.start + g.count; k += 3) {
    const t = index3(geo, k);
    cen.set((pos.getX(t[0]) + pos.getX(t[1]) + pos.getX(t[2])) / 3,
            (pos.getY(t[0]) + pos.getY(t[1]) + pos.getY(t[2])) / 3,
            (pos.getZ(t[0]) + pos.getZ(t[1]) + pos.getZ(t[2])) / 3);
    if (g.materialIndex === baseMatIdx && test(cen, t, pos)) take.push(t);
    else { let a = keepByMat.get(g.materialIndex); if (!a) keepByMat.set(g.materialIndex, a = []); a.push(t); }
  }
  if (!take.length) return null;
  const build = (tris) => {
    const n = tris.length * 3;
    const P = new Float32Array(n * 3), N = nor ? new Float32Array(n * 3) : null,
          U = uv ? new Float32Array(n * 2) : null, U2 = uv2 ? new Float32Array(n * 2) : null;
    let o = 0;
    for (const t of tris) for (const vi of t) {
      P[o * 3] = pos.getX(vi); P[o * 3 + 1] = pos.getY(vi); P[o * 3 + 2] = pos.getZ(vi);
      if (N) { N[o * 3] = nor.getX(vi); N[o * 3 + 1] = nor.getY(vi); N[o * 3 + 2] = nor.getZ(vi); }
      if (U) { U[o * 2] = uv.getX(vi); U[o * 2 + 1] = uv.getY(vi); }
      if (U2) { U2[o * 2] = uv2.getX(vi); U2[o * 2 + 1] = uv2.getY(vi); }
      o++;
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.BufferAttribute(P, 3));
    if (N) gg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); else gg.computeVertexNormals();
    if (U) gg.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    if (U2) gg.setAttribute('uv2', new THREE.BufferAttribute(U2, 2));
    return gg;
  };
  const keepTris = [], keepGroups = []; let start = 0;
  for (const [mi, tris] of keepByMat) { keepTris.push(...tris); keepGroups.push([start, tris.length * 3, mi]); start += tris.length * 3; }
  const keepGeo = build(keepTris); for (const [s, c, mi] of keepGroups) keepGeo.addGroup(s, c, mi);
  hullMesh.geometry = keepGeo;
  const mat = Array.isArray(hullMesh.material) ? hullMesh.material[baseMatIdx] : hullMesh.material;
  const m = new THREE.Mesh(build(take), mat); m.castShadow = true;
  return m;
}
// the boom = base triangles within `R` of the main's foot line G→C
function splitOffBoom(hullMesh, baseMatIdx, G, C, R) {
  const seg = new THREE.Vector3().subVectors(C, G), segLen2 = seg.lengthSq() || 1, tmp = new THREE.Vector3();
  const m = extractBase(hullMesh, baseMatIdx, (c) => {
    let t = tmp.subVectors(c, G).dot(seg) / segLen2; t = Math.max(0, Math.min(1, t));
    const dx = c.x - (G.x + seg.x * t), dy = c.y - (G.y + seg.y * t), dz = c.z - (G.z + seg.z * t);
    return dx * dx + dy * dy + dz * dz < R * R;
  });
  if (m) m.name = 'boom';
  return m;
}
function index3(geo, k) { const i = geo.index; return i ? [i.getX(k), i.getX(k + 1), i.getX(k + 2)] : [k, k + 1, k + 2]; }

// Load + normalize the model ONCE; resolve a reusable template group + label height.
let _template = null;
function loadTemplate() {
  if (_template) return _template;
  const MAT = buildMaterials();
  const source = document.documentElement.classList.contains('mobile-replay') && typeof DecompressionStream === 'function'
    ? readPackedJ80('https://martinalsen.github.io/viewregatta-race58-demo/analysis-20261217-r2/handheld/j80-mesh-62d05cdbd5ae2280.bin', THREE, MAT)
    : new MTLLoader().setPath(ASSET).loadAsync('j80.mtl').then(m => {
        m.preload();
        return new OBJLoader().setMaterials(m).setPath(ASSET).loadAsync('j80.obj');
      });
  _template = source.then(obj => {
        const remap = (mm) => (mm && MAT[mm.name]) || mm;
        let mesh = null;
        obj.traverse((c) => {
          if (!c.isMesh) return; mesh = c; c.castShadow = c.receiveShadow = true;
          c.material = Array.isArray(c.material) ? c.material.map(remap) : remap(c.material);
          const g = c.geometry; if (g.attributes.uv && !g.attributes.uv2) g.setAttribute('uv2', g.attributes.uv);
        });

        // The imported model is the approved visual J/80 master. Its complete assembled plan is
        // scaled and translated as one object until the visible hull reaches the class LOA, beam,
        // and surveyed phone-relative bow. That preserves the accepted hull, cockpit, rig, sail,
        // crew, and rudder relationships. The source mast station remains an accepted visual
        // approximation; it must never justify splitting or reshaping the model.
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const baseIdx = mats.indexOf(MAT.J_04580_base);
        const pos = mesh.geometry.attributes.position, idx = mesh.geometry.index;
        const groups = mesh.geometry.groups.length ? mesh.geometry.groups
          : [{ start: 0, count: (idx ? idx.count : pos.count), materialIndex: 0 }];
        const hb = new THREE.Box3().makeEmpty(); const v = new THREE.Vector3();
        for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k); hb.expandByPoint(v); } }
        const cx = (hb.min.x + hb.max.x) / 2;
        const zlen = hb.max.z - hb.min.z;
        // bow = narrower end of the hull
        const beamAt = (z0, z1) => { let mn = Infinity, mx = -Infinity; for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
            if (v.z >= z0 && v.z <= z1) { mn = Math.min(mn, v.x); mx = Math.max(mx, v.x); } } } return mx - mn; };
        const bowAtMin = beamAt(hb.min.z, hb.min.z + 0.15 * zlen) < beamAt(hb.max.z - 0.15 * zlen, hb.max.z);
        const source = J80_GEOMETRY.sourceAsset;
        const forwardSign = bowAtMin ? -1 : 1;
        // The approved Race-58 visual master is one assembled object. Its native bounding span
        // is the visual calibration, so preserve it with one uniform scale rather than trying to
        // derive an apparent LOA from selected hull triangles. The latter mixes source-artwork
        // details with the physical rule envelope and is precisely what created the long/low
        // regression in Race 99. Physical bow, stern and beam remain a separate tracker-relative
        // rules contract below; they must never reshape the visual object.
        const scale = J80_GEOMETRY.hull.loaM / zlen;
        const FLOAT_DEPTH_M = 1.2;   // waterline at the boot stripe (keel below is clipped at y=0) — sits her 20 cm deeper

        // DECK-EDGE (sheer) PROFILE, sampled from the hull before any geometry is split off: per
        // z-station the max half-beam and the deck height AT the rail. The rail band (outer 28 %
        // of the station's beam) skips the coachroof/cockpit near the centreline; a height cap
        // ~1.4 m above the waterline skips the mast and rigging. The GUARDRAIL (lifeline wires +
        // stanchions + pulpits) also lives in that band, so the deck edge is found by walking UP
        // the hull surface and stopping at the first AIR GAP (> 0.12 m between samples) — the
        // topsides are a continuous sheet up to the sheer, while the wires float well above it.
        // Bins where a stanchion foot makes the metal continuous (no gap) are clamped to their
        // neighbours' level. The crew are seated ON this line (buildCrew placeOnDeck) so they sit
        // just inside the curved hull — on the deck, never up on a lifeline.
        const NDECK = 32;
        const deckHalfB = new Array(NDECK).fill(0), deckHalfBS = new Array(NDECK).fill(0),
              deckSheerY = new Array(NDECK).fill(-Infinity);
        const sheerCapY = hb.min.y + (FLOAT_DEPTH_M + 1.4) / scale;
        const binOf = (z) => Math.max(0, Math.min(NDECK - 1, Math.floor((z - hb.min.z) / zlen * NDECK)));
        for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
            const b = binOf(v.z); deckHalfB[b] = Math.max(deckHalfB[b], Math.abs(v.x - cx)); } }
        // The topsides are COARSELY tessellated (large flat panels), so bins that happen to hold
        // no rail-corner vertex under-measure the beam badly (0.6 m in a 1.2 m-beam station).
        // The hull's beam curve is smooth, so smooth the per-bin measurement with a ±1 running
        // max and use THAT everywhere (band thresholds, seating stations).
        for (let b = 0; b < NDECK; b++)
          deckHalfBS[b] = Math.max(deckHalfB[b - 1] || 0, deckHalfB[b], deckHalfB[b + 1] || 0);
        // TRUE STEM/DECK JOINT. The hull bbox extends to the retracted gennaker bowsprit, so its
        // foremost point is not a place a jib can be tacked.  Find the first *unsmoothed* station
        // with a real hull shoulder instead.  Do not use `deckHalfBS`: its neighbour smoothing
        // borrows the hull beam into the sprit's empty forward bin and puts the tack back on the
        // sprit. The entry lies about 30% into that coarse mesh station; that is the measured
        // point where the J/80's stem meets its deck, on the centreline.
        const stemDeckMax = Math.max(...deckHalfB);
        const stemDeckThreshold = 0.18 * stemDeckMax;
        let stemDeckBin = bowAtMin ? 0 : NDECK - 1;
        if (bowAtMin) {
          for (let b = 0; b < NDECK; b++) if (deckHalfB[b] > stemDeckThreshold) { stemDeckBin = b; break; }
        } else {
          for (let b = NDECK - 1; b >= 0; b--) if (deckHalfB[b] > stemDeckThreshold) { stemDeckBin = b; break; }
        }
        const stemDeckZ = hb.min.z + ((stemDeckBin + (bowAtMin ? 0.30 : 0.70)) / NDECK) * zlen;
        // WATERLINE-BAND half-beam + hull-side FOOT height per bin (for the hull-livery ribbon:
        // the topsides lean in toward the waterline at the bow, and the hull's lower edge rises
        // at the counter — the ribbon must follow both, not hang below the stern)
        const wlHalfB = new Array(NDECK).fill(0), wlHalfBS = new Array(NDECK).fill(0);
        const footRaw = new Array(NDECK).fill(Infinity);
        const wy0 = hb.min.y + (FLOAT_DEPTH_M - 0.05) / scale, wy1 = hb.min.y + (FLOAT_DEPTH_M + 0.5) / scale;
        for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
            const b = binOf(v.z), ax2 = Math.abs(v.x - cx);
            if (ax2 > 0.55 * deckHalfBS[b]) footRaw[b] = Math.min(footRaw[b], v.y);
            if (v.y < wy0 || v.y > wy1) continue;
            wlHalfB[b] = Math.max(wlHalfB[b], ax2); } }
        for (let b = 0; b < NDECK; b++)
          wlHalfBS[b] = Math.max(wlHalfB[b - 1] || 0, wlHalfB[b], wlHalfB[b + 1] || 0);
        // The SHEER as a fitted LINE. Per-bin sampling of the deck edge is hopeless against this
        // tessellation (many 25-cm bins hold not a single rail-corner vertex), but a J/80's sheer
        // line is close to straight — so: measure the deck edge only where it can be measured
        // reliably (bins where a 5-cm height slab in the rail band shows a WIDE athwartship
        // spread — hull surface, not a pencil-thin lifeline wire), filter the survivors to a
        // plausible height window, and least-squares fit y = a + b·z through them. The line is
        // then the deck-edge height everywhere: for seating the crew and for cutting the
        // guardrail loose — no bin can come up empty or poisoned.
        const SLAB = 0.05 / scale;
        const slabs = Array.from({ length: NDECK }, () => new Map());
        for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
            const b = binOf(v.z), ax = Math.abs(v.x - cx);
            if (ax <= 0.72 * deckHalfBS[b] || v.y >= sheerCapY) continue;
            const si = Math.floor((v.y - hb.min.y) / SLAB);
            let s = slabs[b].get(si);
            if (!s) slabs[b].set(si, s = { lo: Infinity, hi: -Infinity, top: -Infinity });
            s.lo = Math.min(s.lo, ax); s.hi = Math.max(s.hi, ax); s.top = Math.max(s.top, v.y); } }
        const fitPts = [];
        const yLo = hb.min.y + (FLOAT_DEPTH_M + 0.45) / scale, yHi = hb.min.y + (FLOAT_DEPTH_M + 1.25) / scale;
        for (let b = 0; b < NDECK; b++) {
          const wide = Math.max(0.06 / scale, 0.18 * deckHalfBS[b]);
          let best = -Infinity;
          for (const s of slabs[b].values())
            if (s.hi - s.lo > wide) best = Math.max(best, s.top);
          if (best > yLo && best < yHi) fitPts.push([hb.min.z + (b + 0.5) / NDECK * zlen, best]);
        }
        let sheerA = hb.min.y + (FLOAT_DEPTH_M + 0.78) / scale, sheerB = 0;   // flat fallback: deck ≈ 0.78 m
        if (fitPts.length >= 2) {
          let sz = 0, sy = 0, szz = 0, szy = 0;
          for (const [z, y] of fitPts) { sz += z; sy += y; szz += z * z; szy += z * y; }
          const n = fitPts.length, den = n * szz - sz * sz;
          if (Math.abs(den) > 1e-6) {
            sheerB = (n * szy - sz * sy) / den; sheerA = (sy - sheerB * sz) / n;
          }
        }
        const lineY = (z) => sheerA + sheerB * z;
        console.log('[j80] sheer fit through', fitPts.length, 'stations');
        for (let b = 0; b < NDECK; b++)
          if (deckHalfBS[b] > 0) deckSheerY[b] = lineY(hb.min.z + (b + 0.5) / NDECK * zlen);

        // The profile gives a reliable fallback, but the imported model contains the physical point
        // where the stem meets the FOREDECK.  It must not be confused with the bow pulpit: that
        // centreline tube rises roughly 35 cm above the deck and projects slightly farther forward.
        // Search a narrow, low deck band, so the jib tack belongs on the deck at the stem rather
        // than on top of the pulpit.  This is the common tack for forestay and jib.
        const fittingMinY = hb.min.y + (FLOAT_DEPTH_M + 0.75) / scale;
        const fittingMaxY = hb.min.y + (FLOAT_DEPTH_M + 1.15) / scale;
        const fittingHalfWidth = 0.03 / scale;
        let stemDeckPoint = null;
        for (const gr of groups) {
          if (gr.materialIndex !== baseIdx) continue;
          for (let k = gr.start; k < gr.start + gr.count; k++) {
            v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
            if (Math.abs(v.x) > fittingHalfWidth || v.y < fittingMinY || v.y > fittingMaxY) continue;
            if (!stemDeckPoint || (bowAtMin ? v.z < stemDeckPoint.z : v.z > stemDeckPoint.z)) {
              stemDeckPoint = v.clone();
            }
          }
        }

        // GUARDRAIL OFF — the TRWC race boats carry no lifelines, so everything hovering above
        // the sheer line in the rail band (stanchions, wires, the stern rail hoops) comes off
        // the hull. The cut starts 10 cm above the line (deck-edge fittings and short stanchion
        // sockets stay); at the stern the band widens toward the centreline to catch the pushpit
        // hoops. The BOW PULPIT always stays on the hull (Ulf: "förpeket skall alltid vara kvar"),
        // so the bow-end stations are excluded from the cut entirely. Kept as a named, HIDDEN
        // mesh — setGuardrailVisible(true) puts the lifelines back.
        //
        // The side band is measured from a per-station TRUE hull centre + per-SIDE half-beam,
        // not from |x − cx|: at this point the boom is still part of the base group (it is only
        // split off further down), and its eased tip inflated the abs-beam on its own side so
        // the 0.72 band started OUTBOARD of that side's wire — one side's lifelines stayed baked
        // into the hull and survived the toggle. Only vertices under the rig cap (`sheerCapY`)
        // count, which keeps the boom/spars out of the measurement.
        {
          const xMinB = new Array(NDECK).fill(Infinity), xMaxB = new Array(NDECK).fill(-Infinity);
          for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
            for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
              if (v.y >= sheerCapY) continue;
              const b = binOf(v.z);
              xMinB[b] = Math.min(xMinB[b], v.x); xMaxB[b] = Math.max(xMaxB[b], v.x); } }
          const xMinS = new Array(NDECK), xMaxS = new Array(NDECK);
          for (let b = 0; b < NDECK; b++) {   // ±1 running extreme, like deckHalfBS (coarse panels)
            xMinS[b] = Math.min(xMinB[b - 1] ?? Infinity, xMinB[b], xMinB[b + 1] ?? Infinity);
            xMaxS[b] = Math.max(xMaxB[b - 1] ?? -Infinity, xMaxB[b], xMaxB[b + 1] ?? -Infinity);
          }
          const halfBTrue = (b) => (xMaxS[b] - xMinS[b]) / 2;
          const maxB = Math.max(...Array.from({ length: NDECK }, (_, b) => Number.isFinite(halfBTrue(b)) ? halfBTrue(b) : 0));
          let hullFirst = 0, hullLast = NDECK - 1;
          for (let b = 0; b < NDECK; b++) if (halfBTrue(b) > 0.3 * maxB) { hullFirst = b; break; }
          for (let b = NDECK - 1; b >= 0; b--) if (halfBTrue(b) > 0.3 * maxB) { hullLast = b; break; }
          const rail = extractBase(mesh, baseIdx, (c) => {
            const b = binOf(c.z);
            if (!Number.isFinite(xMinS[b]) || !Number.isFinite(xMaxS[b]) || !(halfBTrue(b) > 0)) return false;
            const nearBow = bowAtMin ? b <= hullFirst + 3 : b >= hullLast - 3;
            if (nearBow) return false;                       // the bow pulpit is never removed
            const nearStern = bowAtMin ? b >= hullLast - 3 : b <= hullFirst + 3;
            const mid = (xMinS[b] + xMaxS[b]) / 2, off = c.x - mid;
            const halfSide = off >= 0 ? xMaxS[b] - mid : mid - xMinS[b];
            if (Math.abs(off) <= (nearStern ? 0.30 : 0.72) * halfSide) return false;
            const base = lineY(c.z);
            return c.y > base + (nearStern ? 0.05 : 0.10) / scale && c.y < base + 1.3 / scale;
          });
          if (rail) { rail.name = 'guardrail'; rail.visible = false; mesh.parent.add(rail); }
          console.log('[j80] guardrail', rail ? 'removed (hidden)' : 'not found');

          // TEXTURE PATCHES REPAINTED — the source model's deck/coachroof carries a few DARK
          // texture fields (midships, at the mast, in the forepeak) that read as plates hung on
          // the boat. They are real surface geometry (hiding them tore a hole in the coachroof),
          // so the faces are extracted and re-shown with a plain deck-white material instead.
          // Boxes measured from the asset in stern-relative raw coordinates.
          const zStern = (z) => (bowAtMin ? hb.max.z - z : z - hb.min.z);
          const BOARDS = [   // [zs0, zs1, x0, x1, y0, y1] — zStern, x−cx, y−hb.min.y
            [4.86, 5.14, 0.01, 0.29, 2.33, 2.62],    // forepeak patch (hatch)
            [3.90, 4.24, -1.23, 0.99, 2.14, 2.60],   // coachroof field aft of the mast
            [3.58, 3.72, -0.50, 0.80, 2.13, 2.45],   // small field at the mast
            [2.56, 2.76, -0.83, 1.13, 2.07, 2.25],   // transverse field at the cockpit front
          ];
          const boards = extractBase(mesh, baseIdx, (c) => {
            const zs = zStern(c.z), xr = c.x - cx, yr = c.y - hb.min.y;
            return BOARDS.some(([z0, z1, x0, x1, y0, y1]) =>
              zs > z0 && zs < z1 && xr > x0 && xr < x1 && yr > y0 && yr < y1);
          });
          if (boards) {
            boards.name = 'texpatches';
            boards.material = new THREE.MeshStandardMaterial({ color: 0xe4e6e8, roughness: 0.55 });
            mesh.parent.add(boards);
          }
          console.log('[j80] texture patches', boards ? 'repainted deck-white' : 'not found');
        }

        // split the sails into their own models (main / jib / spinnaker) under a named 'sails' group,
        // a sibling of the hull mesh (so they share its transform). The hull mesh stops drawing the
        // sail group. This is the seam for moving/swapping sails later.
        const sailIdx = mats.indexOf(MAT.J_04580_sails);
        const sailGroup = new THREE.Group(); sailGroup.name = 'sails';
        for (const sm of splitSails(mesh.geometry, sailIdx, MAT.J_04580_sails)) { sm.castShadow = true; sailGroup.add(sm); }
        mesh.parent.add(sailGroup);
        if (sailIdx >= 0) mesh.geometry.groups = mesh.geometry.groups.filter((g) => g.materialIndex !== sailIdx);
        mesh.name = 'hull';
        console.log('[j80] sails split into', sailGroup.children.length, 'separate models');

        // Hinge each sail on its LUFF (a vertical axis) so it can trim with the wind. Classify:
        // the spinnaker is the widest sail (billows athwartships); of the other two the jib is
        // nearer the bow and the mainsail nearer the stern. A pivot group sits at the luff and the
        // mesh is offset to stay in place, so rotating the pivot about Y swings the sail.
        let mastLuffZ = null, mastHound = null;              // main-luff references for labels and the jib forestay
        if (sailGroup.children.length >= 2) {
          const aftSign = bowAtMin ? 1 : -1;                 // +z is aft when the bow is at min z
          const info = sailGroup.children.map((m) => {
            m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
            return { m, bb, c: bb.getCenter(new THREE.Vector3()), w: bb.max.x - bb.min.x };
          });
          info.sort((a, b) => b.w - a.w);                    // widest first → spinnaker
          const spin = info[0];
          const rest = info.slice(1).sort((a, b) => (a.c.z - b.c.z) * aftSign);   // forward → aft
          const jib = rest[0], main = rest[rest.length - 1];

          // MAIN — pivot about the MAST (vertical, at the luff) so the luff stays on the mast; the
          // boom (pulled out of the hull) hangs on the same pivot and swings with the sail.
          if (main) {
            const kp = keyPoints(main.m, bowAtMin);
            parameterizeSailCloth(main.m, kp);   // bake cloth-deform attributes (shared by all boats)
            const h = new THREE.Vector3(cx, 0, bowAtMin ? main.bb.min.z : main.bb.max.z);
            mastLuffZ = h.z;                                  // the mast is on the centreline (x=cx) at this z; its tip is straight above
            mastHound = kp.head.clone();                       // the real sail-head point on the mast, for the jib head
            const g = new THREE.Group(); g.name = 'mainPivot'; g.position.copy(h);
            g.userData.num = numberAnchor(kp, scale);
            // Retain a physical clew reference so the jib's forestay-axis rotation can be
            // calibrated against the main at instantiation time.  Imported boat assets do not all
            // agree on local handedness; this makes "positive = leeward on starboard tack" a
            // geometric invariant instead of an assumed sign convention.
            g.userData.clew = kp.aftFoot.clone().sub(h);
            main.m.position.sub(h); g.add(main.m); sailGroup.add(g);
            const boom = splitOffBoom(mesh, baseIdx, kp.foreFoot, kp.aftFoot, 0.22);
            if (boom) { boom.position.sub(h); g.add(boom); }
          }
          // JIB — hung ON THE FORESTAY and pivoting about it, the way the real sail works. The
          // asset models the jib as a small blade set 1.5 m aft of the stem with its head offset
          // from the forestay fitting, and carries NO forestay wire at all. Fix in two steps, both
          // from measured stay anchors (stem/deck joint → forward mast hound, on the TRUE
          // centreline x=0 — NOT `cx`, which the port-eased boom drags aside):
          //  1. REFIT the sail: rotate its luff onto the stay line, scale it up to the stay
          //     (tack directly on the stem/deck fitting, head at the mast hound) and move
          //     the tack to the stem — done on the geometry BEFORE key points / cloth attributes
          //     are derived, so the pivot lands on the stay automatically.
          //  2. Add the missing FORESTAY WIRE itself (static, on the hull like the mast).
          if (jib) {
            // The J/80's forestay lands on the forward mast fitting below the main head, rather
            // than at the masthead.  Locate that physical fitting from the mast geometry around
            // the measured height, instead of borrowing a point from the mainsail (whose head
            // sits aft of the mast and made the jib visibly float beside it).
            const houndTargetY = mastHound ? mastHound.y - 0.55 / scale : null;
            const houndHalfWidth = 0.04 / scale, houndHalfHeight = 0.18 / scale;
            let mastForestayHound = null;
            if (houndTargetY != null) {
              for (const gr of groups) {
                if (gr.materialIndex !== baseIdx) continue;
                for (let k = gr.start; k < gr.start + gr.count; k++) {
                  v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
                  if (Math.abs(v.x) > houndHalfWidth || Math.abs(v.y - houndTargetY) > houndHalfHeight) continue;
                  const dy = Math.abs(v.y - houndTargetY);
                  const better = !mastForestayHound || dy < mastForestayHound.dy - 1e-6 ||
                    (Math.abs(dy - mastForestayHound.dy) <= 1e-6 && (bowAtMin ? v.z < mastForestayHound.p.z : v.z > mastForestayHound.p.z));
                  if (better) mastForestayHound = { p: v.clone(), dy };
                }
              }
            }
            // STAY BOTTOM is the measured stem/deck joint, never the gennaker bowsprit or pulpit.
            const stayTop = mastForestayHound ? mastForestayHound.p : (mastHound ? mastHound.clone() : new THREE.Vector3(0, hb.min.y + 10.02 / scale,
              bowAtMin ? hb.max.z - 4.62 / scale : hb.min.z + 4.62 / scale));
            const stayBot = stemDeckPoint ? stemDeckPoint.clone() : new THREE.Vector3(0, lineY(stemDeckZ), stemDeckZ);
            const stayDir = new THREE.Vector3().subVectors(stayTop, stayBot).normalize();
            // The jib tack and forestay share the same physical stem fitting.  Do not model a
            // strop here: even a small offset leaves a visible floating gap at normal broadcast
            // camera distances.
            const sailTack = stayBot.clone();
            // Use the same mast-hound point as the forestay: the displayed jib
            // must visibly meet both the mast and the bow fitting.
            const sailHead = stayTop.clone();
            {
              const kp0 = keyPoints(jib.m, bowAtMin);
              const luff = new THREE.Vector3().subVectors(kp0.head, kp0.tack);
              const s = sailHead.distanceTo(sailTack) / (luff.length() || 1);
              const q2 = new THREE.Quaternion().setFromUnitVectors(luff.normalize(), stayDir);
              const M = new THREE.Matrix4().makeTranslation(sailTack.x, sailTack.y, sailTack.z)
                .multiply(new THREE.Matrix4().makeRotationFromQuaternion(q2))
                .multiply(new THREE.Matrix4().makeScale(s, s, s))
                .multiply(new THREE.Matrix4().makeTranslation(-kp0.tack.x, -kp0.tack.y, -kp0.tack.z));
              jib.m.geometry.applyMatrix4(M);
            }
            const wire = new THREE.Mesh(
              new THREE.CylinderGeometry(0.012 / scale, 0.012 / scale, stayTop.distanceTo(stayBot), 6),
              new THREE.MeshStandardMaterial({ color: 0x9aa2ab, roughness: 0.6, clippingPlanes: [WATER_CLIP] }));
            wire.name = 'forestay';
            wire.position.lerpVectors(stayBot, stayTop, 0.5);
            wire.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), stayDir);
            mesh.parent.add(wire);
            // A small stainless hound makes the real forestay attachment legible in a broadcast
            // camera view. It is deliberately below the masthead and shares the exact luff point.
            const hound = new THREE.Mesh(
              new THREE.SphereGeometry(0.055 / scale, 10, 8),
              new THREE.MeshStandardMaterial({ color: 0xc3c8cc, metalness: 0.75, roughness: 0.28, clippingPlanes: [WATER_CLIP] }));
            hound.name = 'forestayHound';
            hound.position.copy(stayTop);
            hound.castShadow = true;
            mesh.parent.add(hound);
            const kp = keyPoints(jib.m, bowAtMin);
            parameterizeSailCloth(jib.m, kp);    // bake cloth-deform attributes (shared by all boats)
            const g = new THREE.Group(); g.name = 'jibPivot'; g.position.copy(kp.tack);
            g.userData.axis = new THREE.Vector3().subVectors(kp.head, kp.tack).normalize();
            g.userData.clew = kp.aftFoot.clone().sub(kp.tack);
            // Refitting aligns the luff with the new forestay but deliberately preserves roll
            // around it. The source sail is already eased to port, so retain a fixed correction
            // that centres its clew before any symmetric live trim is applied.
            g.userData.neutralAngle = jibCentrelineAngle(g.userData.axis, kp.tack, g.userData.clew);
            g.userData.num = numberAnchor(kp, scale);
            jib.m.position.sub(kp.tack); g.add(jib.m); sailGroup.add(g);
          }
          // SPINNAKER — like the jib, pivot about the LUFF (tack→head) so the HEAD stays at the
          // masthead and the tack stays on the bowsprit; only the clew/leech swings with the trim.
          // Wrapped in a 'spinMirror' group on the centreline (x = cx): the modelled sail billows to
          // ONE side, so when flown to port we reflect it across the midline (scale.x = -1) to keep the
          // belly convex on either gybe — the port kite is the mirror image of the starboard one.
          if (spin) {
            const kp = keyPoints(spin.m, bowAtMin);
            ensureChordSpan(spin.m, kp);          // chord/span only (rigid kite) — for the shader number
            spin.m.userData.isSpinnaker = true;   // the atlas paints the kite blue → needs its own tint (createJ80)
            const mirror = new THREE.Group(); mirror.name = 'spinMirror'; mirror.position.set(cx, 0, 0);
            const g = new THREE.Group(); g.name = 'spinPivot';
            g.position.set(kp.tack.x - cx, kp.tack.y, kp.tack.z);   // pivot at the tack, relative to the mirror group
            g.userData.axis = new THREE.Vector3().subVectors(kp.head, kp.tack).normalize();
            spin.m.position.sub(kp.tack); g.add(spin.m);
            mirror.add(g); sailGroup.add(mirror);
          }
        }

        // Retract the bowsprit — it is only for the asymmetric spinnaker, which we do not fly.
        // The source-model stem is an explicit calibration datum; asset boxes and coarse vertex
        // bins include fittings and have repeatedly left the long sprit visible in renders.
        {
          const physicalBowZ = source.hullBowZ;
          const sprit = extractBase(mesh, baseIdx, (c) =>
            forwardSign * (c.z - physicalBowZ) > 0.005 && Math.abs(c.x - cx) < 0.45);
          if (sprit) { sprit.name = 'bowsprit'; sprit.visible = false; mesh.parent.add(sprit); }
          console.log('[j80] bowsprit', sprit ? 'retracted (hidden)' : 'not found');
        }

        // STEERING GEAR — the rudder blade + tiller come off the static hull onto a 'rudderPivot'
        // at the stock, so the boat visibly STEERS (setRudderAngle; the scene drives it from the
        // yaw rate). Measured from the asset: the whole assembly is modelled OFF-CENTRE at
        // normalized x ≈ −0.15 (blade zs 0…0.34 spanning y −1.2…0.68, tiller running forward to
        // zs ≈ 1.75). It cannot be cut out with a box test — the transom and aft-deck plating
        // cross the same x-band and a centroid box steals 6× the gear's triangles — so the gear
        // is found as CONNECTED COMPONENTS (position-welded, like the sail split): only thin
        // components lying WHOLLY inside the x-band are steering gear; plating spans wider and
        // is rejected.
        {
          const geo2 = mesh.geometry, pos2 = geo2.attributes.position;
          const grs = geo2.groups.length ? geo2.groups : [{ start: 0, count: pos2.count, materialIndex: 0 }];
          const xSide = bowAtMin ? -1 : 1;                   // normalized x = −(raw x − cx) when the bow is flipped aft
          const zSt = (z) => (bowAtMin ? hb.max.z - z : z - hb.min.z);
          const X0 = 0.09 / scale, X1 = 0.21 / scale, ZMAX = 1.85 / scale, YMAX = hb.min.y + 2.3 / scale;
          const qkey = (x, y2, z) => `${Math.round(x * 1e4)},${Math.round(y2 * 1e4)},${Math.round(z * 1e4)}`;
          const cand = [];                                   // candidate tris (centroid in the aft box)
          const residualRudderKeys = new Set();
          for (const gr of grs) { if (gr.materialIndex !== baseIdx) continue;
            for (let k = gr.start; k + 2 < gr.start + gr.count; k += 3) {
              const t = index3(geo2, k);
              const cxx = (pos2.getX(t[0]) + pos2.getX(t[1]) + pos2.getX(t[2])) / 3;
              const cyy = (pos2.getY(t[0]) + pos2.getY(t[1]) + pos2.getY(t[2])) / 3;
              const czz = (pos2.getZ(t[0]) + pos2.getZ(t[1]) + pos2.getZ(t[2])) / 3;
              const xr = (cxx - cx) * xSide;
              if (xr > X0 && xr < X1 && zSt(czz) < ZMAX && cyy < YMAX) cand.push(t);
              // The OBJ contains a few centreline blade triangles whose vertices are not welded
              // to the off-centre rudder component. Leaving those on the hull turns the rudder
              // into an artificial long counter. A true hull panel is broad at the transom; only
              // thin, low geometry wholly aft of the calibrated transom may join the rudder.
              const x0 = Math.min(...t.map((vi) => pos2.getX(vi)));
              const x1 = Math.max(...t.map((vi) => pos2.getX(vi)));
              const aftOfTransom = -forwardSign * (czz - source.hullTransomZ) > 0.003;
              const narrowGear = x1 - x0 < 0.10 / scale;
              if (aftOfTransom && narrowGear && cyy < YMAX) {
                residualRudderKeys.add(qkey(cxx, cyy, czz));
              }
            } }
          // weld candidate verts by position + union-find into connected components. The weld is
          // COARSER (1 mm) than the take-key (0.1 mm): welded too finely, the densely-tessellated
          // transom fractured along unwelded seams into small fragments that sat fully inside the
          // x-band and swung with the helm.
          const wkey = (x, y2, z) => `${Math.round(x * 1e3)},${Math.round(y2 * 1e3)},${Math.round(z * 1e3)}`;
          const key2id = new Map(), canon = new Map(), par = [];
          const cidOf = (vi) => {
            let id = canon.get(vi);
            if (id !== undefined) return id;
            const kk = wkey(pos2.getX(vi), pos2.getY(vi), pos2.getZ(vi));
            id = key2id.get(kk);
            if (id === undefined) { id = par.length; key2id.set(kk, id); par.push(id); }
            canon.set(vi, id); return id;
          };
          const find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
          const cc = cand.map((t) => t.map(cidOf));
          cc.forEach(([a, b2, c2]) => { par[find(a)] = find(b2); par[find(b2)] = find(c2); });
          const comps = new Map();
          cand.forEach((t, i2) => { const r = find(cc[i2][0]); let a = comps.get(r); if (!a) comps.set(r, a = []); a.push(t); });
          // keep only components SHAPED like the measured gear: everything inside the x-band AND
          // either hard against the transom (blade + head + link) or lying in the tiller's own
          // height slab. Without the shape rules the mainsheet coil on the cockpit sole — a dense
          // little component that happens to sit inside the x-band — swung with the helm.
          const takeKeys = new Set();
          for (const ts of comps.values()) {
            if (ts.length < 30) continue;                    // stray sliver — leave it on the hull
            let ok = true, y0 = Infinity, y1 = -Infinity, zs0 = Infinity, zs1 = -Infinity;
            for (const t of ts) for (const vi of t) {
              const xr = (pos2.getX(vi) - cx) * xSide;
              if (xr < 0.095 / scale || xr > 0.205 / scale) { ok = false; break; }
              const ym = (pos2.getY(vi) - hb.min.y) * scale, zm = zSt(pos2.getZ(vi)) * scale;
              y0 = Math.min(y0, ym); y1 = Math.max(y1, ym); zs0 = Math.min(zs0, zm); zs1 = Math.max(zs1, zm);
            }
            if (!ok) continue;
            // blade/head/link: reaches aft of the stock (zs0 < 0.35 — the FIXED gudgeon halves and
            // deck fittings sit wholly forward of it and must stay); tiller: the bar + grip knob
            const isBlade = zs1 < 0.55 && zs0 < 0.35;
            const isTiller = y0 > 1.78 && y1 < 2.24 && zs0 > 0.10 && zs1 < 1.80;
            if (!isBlade && !isTiller) continue;
            for (const t of ts) takeKeys.add(qkey(
              (pos2.getX(t[0]) + pos2.getX(t[1]) + pos2.getX(t[2])) / 3,
              (pos2.getY(t[0]) + pos2.getY(t[1]) + pos2.getY(t[2])) / 3,
              (pos2.getZ(t[0]) + pos2.getZ(t[1]) + pos2.getZ(t[2])) / 3));
          }
          for (const key of residualRudderKeys) takeKeys.add(key);
          // Do not rely solely on a centroid key calculated before extractBase rebuilds the
          // non-indexed hull geometry.  A handful of centreline blade triangles share seams with
          // the shell but not their centroid quantisation; they previously survived the split and
          // made the rendered hull longer than its calibrated stem-to-transom master.  This direct
          // predicate is deliberately much narrower than a stern-box cut: it can select only the
          // low, centreline, strictly-aft blade remnant, never a transom or deck panel.
          const isResidualCentrelineBlade = (c) =>
            -forwardSign * (c.z - source.hullTransomZ) > 0.003
            && Math.abs(c.x - cx) < 0.035 / scale
            && c.y < YMAX;
          const rudder = extractBase(mesh, baseIdx, (c) =>
            takeKeys.has(qkey(c.x, c.y, c.z)) || isResidualCentrelineBlade(c));
          if (rudder) {
            rudder.name = 'rudder';
            // pivot on the stock: the blade's leading edge at the transom, on the assembly's own
            // x-plane. Vertical axis — the transom rake is small and the deflection is ±30°.
            const zStockRaw = bowAtMin ? hb.max.z - 0.34 / scale : hb.min.z + 0.34 / scale;
            const xStockRaw = cx + xSide * 0.15 / scale;
            const rp = new THREE.Group(); rp.name = 'rudderPivot';
            rp.position.set(xStockRaw, 0, zStockRaw);
            rudder.position.set(-xStockRaw, 0, -zStockRaw);  // verts stay raw; offset like the boom
            rp.add(rudder); mesh.parent.add(rp);
          }
          console.log('[j80] steering gear', rudder ? `split (${takeKeys.size} tris) onto rudderPivot` : 'not found');
        }

        // INTERIOR SHELL — the imported hull is a hollow single-skin shell, so a sightline in
        // through any opening (companionway, hatch, windows, cockpit cubbies) used to exit through
        // the far side's culled backfaces and hit the sea BEHIND the boat; and because the hull is
        // clipped at the waterline, a steep sightline down an opening hit the sea plane drawn at
        // y=0 INSIDE the hull. (A measured blackout box under the coachroof covered only the
        // companionway from some angles and read as a grey slab from others.) Two pieces close
        // every such path for any camera angle and heel, with no measured boxes:
        //  1. LINER: the hull drawn a second time INSIDE-OUT (same geometry, BackSide, matte
        //     near-black) — every through-shell sightline now ends on the hull's own inner
        //     surface, which reads as a shaded cabin with the correct silhouette. Non-base
        //     material groups (window glass) are skipped, so the windows keep their translucency
        //     with the dark far-side liner behind them.
        //  2. CABIN FLOOR: a short dark plate immediately aft of the mast, beneath the
        //     companionway. Its top sits just above the water so the sea plane can never be seen
        //     through that opening, but it does not extend into the cockpit or either quarter.
        // Both are clipped at the waterline like the hull (below y=0 the sea plane occludes
        // everything from any above-water camera, so nothing is needed there).
        {
          const linerMat = new THREE.MeshStandardMaterial({
            color: 0x101316, roughness: 0.95, side: THREE.BackSide, clippingPlanes: [WATER_CLIP],
          });
          linerMat.name = 'J_interior_liner';                  // must NOT match 'J_04580_base' (livery clone)
          const skipMat = new THREE.MeshBasicMaterial({ visible: false });
          const liner = new THREE.Mesh(mesh.geometry,          // shares the (post-split) hull geometry
            Array.isArray(mesh.material) ? mesh.material.map((mm, i2) => i2 === baseIdx ? linerMat : skipMat)
                                         : linerMat);
          liner.name = 'interiorLiner';
          liner.castShadow = liner.receiveShadow = false;
          liner.position.copy(mesh.position); liner.rotation.copy(mesh.rotation); liner.scale.copy(mesh.scale);
          mesh.parent.add(liner);

          // The completed template is seated 0.32 m lower at run time so its painted bottom stays
          // under the water. Keep the cabin floor visibly above the final waterline too: a floor
          // just 0.16 m above the template datum ended up below the rendered sea and did not stop
          // a sightline through the companionway or foredeck hatch.
          const FLOOR_TOP_M = J80_WATERLINE_SINK_M + 0.18;
          const FLOOR_MARGIN = 0.90;                           // stay inside the hull plating
          const CABIN_FLOOR_AFT_RANGE_M = [0.20, 1.55];       // measured from the mast, under the companionway
          const CABIN_FLOOR_MAX_HALF_WIDTH_M = 0.62;          // wider than the hatch, inside the topsides
          const wlY = hb.min.y + FLOAT_DEPTH_M / scale;
          const topY = wlY + FLOOR_TOP_M / scale;
          // Width measured in the floor's OWN height band, and only over the WETTED length —
          // the waterline-band width used for the livery reaches 0.5 m up the flaring topsides,
          // which at the counter is far wider than the hull at floor height (the first cut of
          // this floor stuck out past the transom as a black shelf on the water). Measured at
          // TWO heights (waterline and floor top) because the sections are V-ish: a rectangular
          // slab as wide as the hull at the top pokes through the plating lower down at the bow.
          // Fine stations (~8 cm) with a running MIN over ±1 bin: at the bow/counter tapers the
          // hull narrows within a single coarse bin, and any width read there as a bin-max poked
          // through the plating as a black flap on the water. The beam curve is concave along z,
          // so the chord between two conservatively-narrow stations stays inside the hull.
          const NB2 = 96;
          const topHalfB = new Array(NB2).fill(0), midHalfB = new Array(NB2).fill(0),
                botHalfB = new Array(NB2).fill(0), depth = new Array(NB2).fill(0);
          const midY = (wlY + topY) / 2;
          const binOf2 = (z) => Math.max(0, Math.min(NB2 - 1, Math.floor((z - hb.min.z) / zlen * NB2)));
          for (const gr of groups) { if (gr.materialIndex !== baseIdx) continue;
            for (let k = gr.start; k < gr.start + gr.count; k++) { v.fromBufferAttribute(pos, idx ? idx.getX(k) : k);
              const b2 = binOf2(v.z), ax3 = Math.abs(v.x - cx);
              // hull DEPTH below the waterline per station (how far the wetted body reaches down)
              // — a positive measure that can be gap-bridged; a boolean "any vert below" left most
              // of these 8-cm bins empty on this coarse mesh and starved the wetted-length test
              if (v.y < wlY) depth[b2] = Math.max(depth[b2], wlY - v.y);
              if (v.y >= wlY - 0.02 / scale && v.y <= wlY + 0.06 / scale)
                botHalfB[b2] = Math.max(botHalfB[b2], ax3);
              if (v.y >= midY - 0.04 / scale && v.y <= midY + 0.04 / scale)
                midHalfB[b2] = Math.max(midHalfB[b2], ax3);
              if (v.y >= topY - 0.06 / scale && v.y <= topY + 0.02 / scale)
                topHalfB[b2] = Math.max(topHalfB[b2], ax3); } }
          // the model's panels are large, so many 8-cm bins hold no vertex — bridge interior
          // gaps by linear interpolation between the measured stations either side
          const bridge = (arr) => {
            let prev = -1;
            for (let i5 = 0; i5 < NB2; i5++) {
              if (!(arr[i5] > 0)) continue;
              if (prev >= 0 && i5 - prev > 1)
                for (let j = prev + 1; j < i5; j++)
                  arr[j] = arr[prev] + (arr[i5] - arr[prev]) * (j - prev) / (i5 - prev);
              prev = i5;
            }
          };
          bridge(topHalfB); bridge(midHalfB); bridge(botHalfB); bridge(depth);
          const wetted = depth.map((d) => d * scale > 0.03);   // hull genuinely below the water here
          const st = [];                                       // [z, halfBeam] beneath the companionway
          const END_CLEAR = 3;                                 // bins (~25 cm) clear of each wetted end —
          for (let b2 = END_CLEAR; b2 < NB2 - END_CLEAR; b2++) {   // the stem/counter curve inside one bin
            let clear = true;
            for (let j = -END_CLEAR; j <= END_CLEAR; j++) if (!wetted[b2 + j]) { clear = false; break; }
            if (!clear) continue;
            const narrow = (arr) => Math.min(arr[b2 - 1] || Infinity, arr[b2] || Infinity, arr[b2 + 1] || Infinity);
            // MIN across all three heights: the bow entry is HOLLOW (concave sections), so a wall
            // spanning only the measured top/bottom widths cut out through the plating between them
            const w = Math.min(narrow(topHalfB), narrow(midHalfB), narrow(botHalfB));
            const stationZ = hb.min.z + (b2 + 0.5) / NB2 * zlen;
            const aftOfMastM = mastLuffZ == null ? Infinity
              : (stationZ - mastLuffZ) * (bowAtMin ? 1 : -1) * scale;
            if (aftOfMastM < CABIN_FLOOR_AFT_RANGE_M[0] || aftOfMastM > CABIN_FLOOR_AFT_RANGE_M[1]) continue;
            if (Number.isFinite(w) && w * scale > 0.25)
              st.push([stationZ, Math.min(w * FLOOR_MARGIN, CABIN_FLOOR_MAX_HALF_WIDTH_M / scale)]);
          }
          if (st.length >= 2) {
            // A top face is sufficient to stop every ordinary above-water sightline through an
            // opening. Do not close it with vertical side walls: even a conservatively measured
            // waterline width can cross the coarse, concave counter between samples, and an opaque
            // dark wall then appears outside the starboard quarter as a black plate. A front-facing
            // top-only occluder cannot be seen through the exterior topsides.
            const vtx = [], idxs = [];
            for (const [z, w] of st)
              vtx.push(cx - w, topY, z, cx + w, topY, z);
            for (let i3 = 0; i3 + 1 < st.length; i3++) {
              const a = i3 * 2, b3 = a + 2;
              idxs.push(a, b3, a + 1, a + 1, b3, b3 + 1);          // top face
            }
            const fg = new THREE.BufferGeometry();
            fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vtx), 3));
            fg.setIndex(idxs); fg.computeVertexNormals();
            const floorMat = new THREE.MeshStandardMaterial({
              color: 0x101316, roughness: 0.95, side: THREE.FrontSide, clippingPlanes: [WATER_CLIP],
            });
            floorMat.name = 'J_interior_floor';
            const floor = new THREE.Mesh(fg, floorMat);
            floor.name = 'cabinFloor';
            floor.castShadow = floor.receiveShadow = false;
            floor.position.copy(mesh.position); floor.rotation.copy(mesh.rotation); floor.scale.copy(mesh.scale);
            mesh.parent.add(floor);
          }

          // Do not add a separately measured, deck-coloured hatch plate here. It was transformed
          // in the imported asset's frame while the hull was later normalised and became the wide
          // white protrusion on the foredeck. The elevated interior liner and floor above share
          // the hull frame and close every opening without external patch geometry.
          console.log('[j80] interior shell: liner + companionway floor over', st.length, 'stations');
        }

        // Centre the complete visual master on the same verified hull midpoint used by the former
        // Race-58 review reel. The raw bbox contains a thin retracted bowsprit, so identify the
        // forward hull shoulder from its beam before calculating the midpoint. This is a visual
        // transform only: the physical rules envelope is declared independently below.
        const maxBeam = beamAt(hb.min.z, hb.max.z) || 1;
        const sternZ = bowAtMin ? hb.max.z : hb.min.z;
        let bowZ = bowAtMin ? hb.min.z : hb.max.z;
        const stepZ = zlen / 48;
        for (let s = 0; s <= 48; s++) {
          const z = bowAtMin ? hb.min.z + s * stepZ : hb.max.z - s * stepZ;
          if (beamAt(z - stepZ, z + stepZ) > 0.28 * maxBeam) { bowZ = z; break; }
        }
        const midZ = (bowZ + sternZ) / 2;
        const rulesGeometry = Object.freeze({
          forwardFromTrackerM: J80_GEOMETRY.tracker.bowFromTrackM,
          transomFromTrackerM: J80_GEOMETRY.tracker.transomFromTrackM,
          aftermostFromTrackerM: J80_GEOMETRY.tracker.aftermostFromTrackM,
          halfBeamM: J80_GEOMETRY.hull.beamM / 2,
          reference: 'official_j80_dimensions_trwc_mast_tracker_survey_and_planform_validation',
        });
        obj.position.set(-cx, -hb.min.y - FLOAT_DEPTH_M / scale, -midZ);
        // rudder stock in the NORMALIZED boat frame (metres, +Z aft) — the crew's tiller-extension
        // grip swings about this point as the tiller steers (see setRudderAngle / crew.setTiller)
        {
          const rpv = obj.getObjectByName('rudderPivot');
          if (rpv) rpv.userData.stockN = {
            x: (bowAtMin ? 1 : -1) * (rpv.position.x - cx) * scale,
            z: (bowAtMin ? 1 : -1) * (rpv.position.z - midZ) * scale,
          };
        }
        // One source object, one uniform root scale. Do not separately fit the hull in plan: that
        // necessarily distorts its relationship to the rig and cockpit in this approved asset.
        const tpl = new THREE.Group(); tpl.scale.setScalar(scale); tpl.rotation.y = bowAtMin ? 0 : Math.PI;
        tpl.add(obj);
        // MAST-TIP horizontal offset (the label anchor): the J/80 mast is stepped FORWARD of the hull
        // midpoint, so a label pinned at the boat origin (0,0) floats above the hull CENTRE, not the
        // mast top (reviewer). The mast sits on the centreline (x = cx → 0 after centring) at the
        // main-luff z (`mastLuffZ`), captured above; its tip is straight above. Transform that z into
        // the normalized visual frame (the same −midZ offset and bow flip the model gets).
        const mastX = 0;
        const mastZ = mastLuffZ != null ? (bowAtMin ? 1 : -1) * (mastLuffZ - midZ) * scale : 0;
        // The deck profile converted into the NORMALIZED boat frame (metres, y=0 at the waterline,
        // +Z aft) as a clamped, interpolating lookup — consumed by buildCrew to seat the crew.
        const stations = [];
        for (let b = 0; b < NDECK; b++) {
          if (!(deckHalfBS[b] > 0) || deckSheerY[b] === -Infinity) continue;
          const zRaw = hb.min.z + (b + 0.5) / NDECK * zlen;
          stations.push({ z: (bowAtMin ? 1 : -1) * (zRaw - midZ) * scale,
                          x: deckHalfBS[b] * scale,
                          y: (deckSheerY[b] - hb.min.y) * scale - FLOAT_DEPTH_M });
        }
        stations.sort((a, b) => a.z - b.z);
        const deckAt = (z) => {
          if (!stations.length) return null;
          if (z <= stations[0].z) return stations[0];
          for (let i = 1; i < stations.length; i++) if (z <= stations[i].z) {
            const a = stations[i - 1], b = stations[i], t = (z - a.z) / ((b.z - a.z) || 1);
            return { z, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
          }
          return stations[stations.length - 1];
        };
        // LIVERY FRAME: the livery is PROJECTED onto the existing hull surface per fragment in a
        // shader (see applyLivery) — no film geometry, no atlas edits. (Baking into the texture
        // atlas was tried and fails on this asset: the atlas is SHARED, many triangles map onto
        // the same gelcoat texels, so painting one splatters all.) The shader needs the hull's
        // The livery and rig share the same measured stem/deck joint, keeping every bow graphic
        // and attachment on the boat rather than the retracted gennaker bowsprit.
        const zTipRaw = stemDeckZ;
        const liveryFrame = {
          z0: zTipRaw,                                         // stem (u = 0)
          z1: bowAtMin ? hb.max.z : hb.min.z,                  // stern (u = 1)
          waterY: hb.min.y + FLOAT_DEPTH_M / scale,
          cx, sheerA, sheerB,
          sideSign: bowAtMin ? 1 : -1,                         // sign(raw x − cx) → boat side
        };
        return { tpl, labelY: ((mastHound?.y ?? hb.max.y) - hb.min.y) * scale - FLOAT_DEPTH_M + 1.0, mastX, mastZ, deckAt, liveryFrame, rulesGeometry,
          visualFrame: { scale, midZ, bowAtMin } };
  }).catch(error => { _template = null; throw error; });
  return _template;
}

// A race-bib texture for the crew's T-SHIRT, WRAPPED ONCE around the open shirt tube so the singlet
// goes all the way round the upper body — and, the tube being a plain cylinder (no end caps), the
// FULL artwork height is visible undistorted (e.g. Japan's red disc on its white field, not a red
// smear). For the 12 TRWC nations the source is the bib artwork cell — a front+back PAIR — so the
// front singlet comes round the chest and the back panel round the back on a single wrap (repeat 1);
// non-TRWC bibs are drawn twice inside drawBibVest so they too read front and back. The atlas loads
// async: we paint the procedural fallback now and repaint with the artwork (and flag the texture for
// re-upload) the moment it is ready. Grey if no team.
function bibVestTexture(bibCode) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 286;                          // one atlas cell = a front+back pair
  const paint = () => {
    const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    drawBibVest(g, bibCode, c.width, c.height);
  };
  paint();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(1, 1);    // the pair already wraps the body once
  // Quarter-turn shift so each PANEL is centred on a face, not split across one. The capsule's U runs
  // around the body with U=0 at +Z and U=0.5 at -Z (the chest). The cell is [front | back], so front is
  // texture U 0..0.5, back 0.5..1. Without this the seam BETWEEN the panels lands on the chest; +0.75
  // centres the FRONT panel (tex U 0.25) on the chest (-Z) and the BACK panel (tex U 0.75) on the back
  // (+Z), pushing both vertical seams onto the sides where a real singlet's side seams sit.
  t.offset.x = 0.75;
  onBibsReady(() => { paint(); t.needsUpdate = true; });  // swap in the artwork once the atlas loads
  return t;
}

// --- HULL LIVERY 'gsys' — the GSYS fleet's racing paint (organizer's photos of the real boats;
// TRWC 2026 races these same hulls, so both events bind to this scheme) ---------------------------
// Each topside carries the current GSYS racing livery: one BLACK bow field sweeping aft from the
// stem, two WHITE diagonal strokes inside that field, and a YELLOW anchor and boat number.  The
// white aft topsides remain clean.  The starboard side is the mirror image of port, with digits
// kept upright. Painted on a canvas and draped over a conformal ribbon (deck edge → waterline)
// built from the measured hull profile.
// Paint the livery ARTWORK canvas (u: stem → stern, v: sheer at the top). `fields` draws the
// shared black fields / stripes / cove line / anchors (baked into the hull atlas); `digits`
// draws the per-boat number (kept on a thin transparent film so each boat differs).
function liveryArt(sailNumber, flip, { fields = true, digits = true } = {}) {
  const W = 2048, H = 384;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  // The LAYOUT is identical on both sides (u runs stem → stern on both ribbons; the visual
  // mirroring happens by itself when the other side is viewed). Only the GLYPHS (digits) must be
  // pre-mirrored on one side, or they would read reversed there.
  const X = (u) => u * W;
  const YEL = '#f4c400';
  if (fields) {
    // Replace the source texture's former paintwork across the whole topside ribbon. Individual
    // transparent marks would leave its obsolete black stripes showing through the new GSYS design.
    g.fillStyle = '#f4f5f6';
    g.fillRect(0, 0, W, H);
    drawGsysBowFields(g, W, H);
    // Yellow anchor: compact and above/aft of the number, like the real GSYS boats.
    g.strokeStyle = YEL; g.fillStyle = YEL; g.lineCap = 'round';
    const anchorAt = (uxc, s, vyc = 0.42) => { // an anchor glyph centred at u `uxc`, scale s·H
      const ax = X(uxc), ay = H * vyc, u = H * s;
      g.lineWidth = u * 0.16;
      g.beginPath(); g.arc(ax, ay - u * 0.62, u * 0.2, 0, 2 * Math.PI); g.stroke();             // ring
      g.beginPath(); g.moveTo(ax, ay - u * 0.42); g.lineTo(ax, ay + u * 0.72); g.stroke();      // shank
      g.beginPath(); g.moveTo(ax - u * 0.42, ay - u * 0.08); g.lineTo(ax + u * 0.42, ay - u * 0.08); g.stroke();   // stock
      g.beginPath(); g.moveTo(ax - u * 0.55, ay + u * 0.4); g.lineTo(ax, ay + u * 0.72); g.lineTo(ax + u * 0.55, ay + u * 0.4); g.stroke();   // arms
    };
    anchorAt(0.275, 0.20, 0.34);
  }
  if (digits) {
    const num = String(sailNumber ?? '').trim();
    if (num) {
      g.fillStyle = YEL;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      // Large low number on the black bow field. The stern stays free of a duplicate identifier.
      for (const [ux, fs, vy] of [[0.145, 0.55, 0.64]]) {
        g.font = `900 ${Math.round(H * fs)}px Arial`;
        g.save();
        g.translate(X(ux), H * vy);
        if (flip) g.scale(-1, 1);
        g.fillText(num, 0, 0);
        g.restore();
      }
    }
  }
  return c;
}

// The per-boat livery texture (full artwork + this boat's digits).
function liveryTexture(sailNumber, flip) {
  const t = new THREE.CanvasTexture(liveryArt(sailNumber, flip));
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData.hullPaintRevision = J80_HULL_PAINT_REVISION;
  return t;
}

// A deliberately simple reserve / white-hull skin. The boat number is a physical-hull identifier
// in the bow roundel; the event lock-up at the stern comes from presentation data. This keeps the
// skin capability reusable for any event while allowing TRWC to select its own mark.
function roundBowNumberLiveryTexture(sailNumber, flip, sternMarkAsset = null) {
  const W = 2048, H = 384;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const draw = (mark = null) => {
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#f6f6f3'; g.fillRect(0, 0, W, H);
    // Both canvases use physical hull coordinates (u: stem -> stern). Mirroring the entire
    // starboard canvas exchanges those anchors, putting the bow roundel at the aft waterline.
    // Keep every mark at its physical station and pre-mirror only glyph artwork so it reads
    // normally after the opposite side of the hull is projected into the camera.
    // A high-contrast roundel, rather than the GSYS bow panel, identifies the white reserve hulls.
    const cx = W * 0.14, cy = H * 0.55, r = H * 0.31;
    g.fillStyle = '#fff'; g.strokeStyle = '#121820'; g.lineWidth = H * 0.025;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#111'; g.font = `800 ${Math.round(H * 0.48)}px Arial`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.save();
    g.translate(cx, cy + H * 0.02);
    if (flip) g.scale(-1, 1);
    g.fillText(String(sailNumber ?? ''), 0, 0);
    g.restore();
    if (mark?.width && mark?.height) {
      const maxW = W * 0.24, maxH = H * 0.68;
      const scale = Math.min(maxW / mark.width, maxH / mark.height);
      const mw = mark.width * scale, mh = mark.height * scale;
      g.save();
      g.translate(W * 0.80, 0);
      if (flip) g.scale(-1, 1);
      g.drawImage(mark, -mw / 2, (H - mh) / 2, mw, mh);
      g.restore();
    } else {
      g.fillStyle = '#1a2633'; g.font = `700 ${Math.round(H * 0.17)}px Arial`;
      g.save();
      g.translate(W * 0.80, H * 0.54);
      if (flip) g.scale(-1, 1);
      g.fillText('EVENT', 0, 0);
      g.restore();
    }
  };
  draw();
  if (sternMarkAsset) {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => { draw(img); tex.needsUpdate = true; };
    img.src = new URL(`assets/${sternMarkAsset}`, document.baseURI).href;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  tex.userData.hullPaintRevision = J80_HULL_PAINT_REVISION;
  return tex;
}

// Project the livery onto the EXISTING hull surface, per fragment: the shader knows every surface
// point's raw-frame position, maps it to the livery canvas by (length-fraction, height-fraction)
// and blends the artwork over the gelcoat. No film geometry, no atlas edits — the graphics lie
// exactly on the hull, following every curve of the bow and counter. Side-facing fragments only
// (the deck stays clean); each side samples its own canvas so the digits read upright.
// TOPSIDES ONLY — the livery must never reach INSIDE the boat. The single hull mesh carries the
// interior as well (cockpit sole and footwell, the inner faces of the coamings and the cockpit
// bulkhead), and those surfaces sit in exactly the same length/height band as the topsides, so a
// position-only test paints the cockpit black-and-yellow too. The distinguishing property is which
// way the surface LOOKS: every topside fragment faces OUTBOARD (its normal points away from the
// centreline, i.e. agrees in sign with its own offset from the centreline) while every interior
// side face looks INBOARD. So the artwork is masked by `sideOffset · normal.x` — the vertical
// interior faces drop out, the near-horizontal ones (sole, seats, deck) already fail the
// |normal.y| test, and the deck edge stops being splashed from below. The one surface that test
// gets wrong is the STEM: there the hull wraps round a fine convex edge, so the smoothed normal
// swings through the fore-aft direction and reads "inboard" just abaft the cutwater — which left a
// white wedge on the leading edge of an otherwise black bow. A forward-LOOKING fragment in the
// forward `STEM_U` of the length can only be the stem (the hull is solid there), so that is
// re-admitted. Both tests are smoothstepped rather than hard-cut so the joins don't alias.
const STEM_U = 0.25;    // length-fraction within which a forward-facing fragment must be the stem
function applyLivery(baseMat, texNoFlip, texFlip, frame) {
  const m = baseMat.clone();
  m.name = 'J_04580_base_livery';
  if ([texNoFlip, texFlip].some(t => t.userData.hullPaintRevision !== J80_HULL_PAINT_REVISION))
    throw new Error('Incomplete J/80 hull paint on port or starboard');
  m.userData.hullPaintRevision = texNoFlip.userData.hullPaintRevision;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uLivExteriorOnly = { value: false };
    shader.uniforms.uLivN = { value: texNoFlip };
    shader.uniforms.uLivF = { value: texFlip };
    shader.uniforms.uLivA = { value: new THREE.Vector4(frame.z0, frame.z1, frame.waterY, frame.cx) };
    shader.uniforms.uLivB = { value: new THREE.Vector3(frame.sheerA, frame.sheerB, frame.sideSign) };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLivPos; varying vec3 vLivNrm;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLivPos = position; vLivNrm = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vLivPos; varying vec3 vLivNrm;
        uniform bool uLivExteriorOnly;
        uniform sampler2D uLivN; uniform sampler2D uLivF;
        uniform vec4 uLivA; uniform vec3 uLivB;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        {
          float lu = (vLivPos.z - uLivA.x) / (uLivA.y - uLivA.x);
          float sheerY = uLivB.x + uLivB.y * vLivPos.z;
          float lv = (vLivPos.y - uLivA.z) / max(0.2, sheerY - uLivA.z);
          vec3 nrm = normalize(vLivNrm);                        // interpolation shortens it
          float sx = vLivPos.x - uLivA.w;                       // offset from the centreline
          float fwd = sign(uLivA.x - uLivA.y);                  // raw-frame direction of the bow
          float topside = smoothstep(-0.03, 0.03, sx * nrm.x);              // looks OUTBOARD
          float stem = smoothstep(0.30, 0.55, nrm.z * fwd)                  // looks FORWARD…
                     * step(lu, ${STEM_U.toFixed(2)});                      // …up in the bow
          float paint = uLivExteriorOnly ? 1.0 : max(topside, stem);
          // Filter the hull-fixed waterline over one screen pixel, including on the high side in heel.
          float halfPixel = max(0.00001, 0.5 * fwidth(lv));
          paint *= smoothstep(-halfPixel, halfPixel, lv);
          if (paint > 0.0 && (uLivExteriorOnly || abs(nrm.y) < 0.72) && lu > 0.0 && lu < 1.0 && lv < 1.03) {
            vec2 luv = vec2(lu, clamp(lv, 0.0, 1.0));
            vec4 lc = sx * uLivB.z > 0.0
              ? texture2D(uLivF, luv) : texture2D(uLivN, luv);
            diffuseColor.rgb = mix(diffuseColor.rgb, lc.rgb, lc.a * paint);
          }
        }`);
  };
  m.needsUpdate = true;
  return m;
}

// --- CREW: procedural sailors seated on the side deck (the J/80 model carries no figures) --------
// Four crew sit ON the windward side deck (hips on the sheer line sampled from the hull, so nobody
// hovers outside the curved topsides), facing INBOARD the way hiking sailors sit — legs across the
// deck, torso leaning back outboard as the heel builds. True-scale metres in the boat's heel frame;
// forward = -Z, the person's local "front" (chest) = -Z before the inboard yaw. Each sailor's RACE
// BIB is a small T-SHIRT: an open tube round the torso carrying the full singlet artwork (front
// panel on the chest, back panel on the back) plus short sleeves that sample the singlet's shoulder
// colour — so e.g. Japan's red disc on white reads as drawn, not as a solid red vest. The four
// differ in complexion, headwear and hair (half of them wear a ponytail — see `looks` in buildCrew),
// so the crew reads as a mixed one at broadcast distance instead of four clones.

// Geometry + the fleet-shared materials are built once (module level) — every sailor on every boat
// reuses them; only the bib (vest) material is per boat.
let _crewGeo = null, _crewMats = null;
function crewGeo() {
  if (_crewGeo) return _crewGeo;
  const G = {
    pelvis: new THREE.CapsuleGeometry(0.10, 0.13, 4, 10),      // laid athwart at the seat
    torso: new THREE.CapsuleGeometry(0.105, 0.26, 4, 12),      // base layer under the shirt
    shirt: new THREE.CylinderGeometry(0.165, 0.148, 0.30, 16, 1, true),
    sleeve: new THREE.CylinderGeometry(0.055, 0.048, 0.13, 10, 1, true),
    upperArm: new THREE.CapsuleGeometry(0.041, 0.15, 4, 8),
    foreArm: new THREE.CapsuleGeometry(0.036, 0.16, 4, 8),
    hand: new THREE.SphereGeometry(0.042, 8, 6),
    neck: new THREE.CylinderGeometry(0.046, 0.052, 0.09, 8),
    head: new THREE.SphereGeometry(0.098, 14, 12),
    nose: new THREE.SphereGeometry(0.017, 6, 5),
    capCrown: new THREE.SphereGeometry(0.103, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.46),
    capBrim: new THREE.CylinderGeometry(0.098, 0.098, 0.016, 10),
    hair: new THREE.SphereGeometry(0.101, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairLong: new THREE.SphereGeometry(0.102, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.74),  // down over the nape
    tailRoot: new THREE.SphereGeometry(0.050, 10, 8),          // the gather at the nape
    tail: new THREE.CylinderGeometry(0.039, 0.016, 0.19, 8),   // the tail itself, tapering
    thigh: new THREE.CapsuleGeometry(0.058, 0.20, 4, 10),
    shin: new THREE.CapsuleGeometry(0.047, 0.20, 4, 10),
    shoe: new THREE.BoxGeometry(0.075, 0.048, 0.15),
  };
  G.shirt.scale(1, 1, 0.78);                                   // chest-shaped ellipse, baked once
  G.sleeve.scale(1, 1, 0.85);
  G.torso.scale(1, 1, 0.8);                                    // slimmer than the shirt tube — must
                                                               // never poke through the chest artwork
  // The sleeves sample ONE texel of the bib texture (upper-front chest, above the placket) so the
  // short sleeves pick up the singlet's shoulder colour whatever the nation's artwork looks like.
  { const uv = G.sleeve.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5, 0.85); }
  _crewGeo = G; return G;
}
function crewMats() {
  if (_crewMats) return _crewMats;
  const std = (color, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness });
  _crewMats = {
    skins: [std(0xd9b08c, 0.65), std(0x8d5a3b, 0.65)],         // two complexions — not four clones
    base: std(0x2b3540),                                       // technical top under the bib (arms)
    pants: std(0x252b33),                                      // sailing shorts / trousers
    shoe: std(0x14181d, 0.6),
    caps: [std(0x1d2c3f), std(0xe8e4da), std(0x8c1f28)],       // navy / white / red caps
    hairs: [std(0x3a2e24), std(0x6d4a2c)],                     // dark / lighter brown
  };
  return _crewMats;
}

// One seated sailor. Local frame: origin at the SEAT (deck contact), chest facing -Z; buildCrew
// yaws the whole figure so the chest faces inboard from whichever rail they sit on. `look` picks
// the complexion and headwear so the four crew read as four different people.
function _person(vestMat, look) {
  const G = crewGeo(), M = crewMats(), skin = look.skin;
  const g = new THREE.Group();
  const mk = (geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; return m;
  };
  const hips = new THREE.Group(); g.add(hips);                 // torso (and everything on it) pivots here
  const pelvis = mk(G.pelvis, M.pants, 0, 0.09, 0); pelvis.rotation.z = Math.PI / 2; hips.add(pelvis);
  hips.add(mk(G.torso, M.base, 0, 0.35, 0));
  hips.add(mk(G.shirt, vestMat, 0, 0.38, 0));                  // the bib T-shirt, artwork wrapped once
  // arms — a shoulder pivot per side; the forearm folds at the elbow so hands rest toward the
  // knees. animate() straightens the helm's aft arm out toward the tiller.
  const arms = [];
  for (const sx of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(sx * 0.185, 0.52, 0);
    sh.rotation.set(0.25, 0, sx * 0.32);                       // hang slightly forward + out
    sh.add(mk(G.sleeve, vestMat, 0, -0.05, 0));                // short sleeve in the singlet colour
    sh.add(mk(G.upperArm, skin, 0, -0.13, 0));
    const elbow = new THREE.Group(); elbow.position.set(0, -0.22, 0); elbow.rotation.x = 1.05;
    elbow.add(mk(G.foreArm, skin, 0, -0.09, 0));
    const hand = mk(G.hand, skin, 0, -0.19, 0);
    elbow.add(hand);
    sh.add(elbow); hips.add(sh);
    arms.push({ g: sh, elbow, hand, sx });
  }
  // neck + head (face toward -Z: a nose, and a cap brim over it — or bare hair)
  hips.add(mk(G.neck, skin, 0, 0.585, 0));
  const head = new THREE.Group(); head.position.set(0, 0.70, 0); hips.add(head);
  const skull = mk(G.head, skin, 0, 0, 0); skull.scale.set(0.94, 1.12, 1.0); head.add(skull);
  head.add(mk(G.nose, skin, 0, -0.012, -0.098));
  const hairMat = look.hair || M.hairs[0];
  if (look.cap) {
    head.add(mk(G.capCrown, look.cap, 0, 0.018, 0));
    head.add(mk(G.capBrim, look.cap, 0, 0.028, -0.085));
  } else {
    head.add(mk(look.ponytail ? G.hairLong : G.hair, hairMat, 0, 0.012, 0));
  }
  // PONYTAIL — the crew is a mixed one, so half the figures wear their hair gathered and tailed.
  // It hangs off the NAPE (the face is -Z, so the back of the head is +Z) and trails aft-and-down
  // the back, which reads the same whether the sailor is bare-headed or has it out through the
  // back of a cap — the way it is actually worn. On the head group, so it swings as they look
  // around and leans with the hike.
  if (look.ponytail) {
    const tail = new THREE.Group(); tail.position.set(0, -0.005, 0.084);
    tail.rotation.x = -0.38;                                   // down the back, trailing aft
    tail.add(mk(G.tailRoot, hairMat, 0, 0.012, 0));
    tail.add(mk(G.tail, hairMat, 0, -0.10, 0));
    head.add(tail);
  }
  // legs — seated: thighs run forward (-Z, knees a touch up and apart), shins drop at the knee,
  // shoes level on the deck. On its own pivot so the pose survives the torso's hike lean.
  const legs = new THREE.Group(); g.add(legs);
  for (const sx of [-1, 1]) {
    const thigh = new THREE.Group(); thigh.position.set(sx * 0.085, 0.10, -0.02);
    thigh.rotation.set(-1.30, 0, sx * 0.10);                   // group +Y → forward, knee ~15° up
    thigh.add(mk(G.thigh, M.pants, 0, 0.10, 0));
    const knee = new THREE.Group(); knee.position.set(0, 0.26, 0); knee.rotation.x = -0.84;
    knee.add(mk(G.shin, M.pants, 0, 0.10, 0));
    const shoe = mk(G.shoe, M.shoe, 0, 0.26, -0.03); shoe.rotation.x = 2.14; knee.add(shoe);
    thigh.add(knee); legs.add(thigh);
  }
  return { group: g, hips, head, arms, legs };
}

function buildCrew(bibCode) {
  let physicalFrame = null;
  const point = (x, y, z) => physicalFrame ? physicalFrame.point(x, y, z) : { x, y, z };
  const group = new THREE.Group();
  group.name = 'crew';
  group.visible = false;                                     // OFF by default; turned on per race
  // The whole crew share one shirt material — the race bib wrapped round the body (grey if no
  // team). DoubleSide because the shirt/sleeve tubes are open-ended.
  const vestMat = new THREE.MeshStandardMaterial({
    map: bibVestTexture(bibCode), roughness: 0.6, side: THREE.DoubleSide,
  });
  const M = crewMats();
  // Four different people — two complexions, three cap colours, and HALF the crew wearing a
  // ponytail (one under a cap, one bare-headed), so a J/80 crew reads as the mixed crew a team
  // race actually fields rather than four identical figures.
  const looks = [
    { skin: M.skins[0], cap: M.caps[0] },
    { skin: M.skins[1], cap: M.caps[1], ponytail: true, hair: M.hairs[0] },
    { skin: M.skins[0], cap: null, ponytail: true, hair: M.hairs[1] },
    { skin: M.skins[1], cap: M.caps[2] },
  ];
  // FOUR crew, ALL seated on the WINDWARD side deck spread fore-and-aft (the reviewer: four up on
  // the rail), hips just inside the deck edge. The live TRWC master used one common rail seat line,
  // not a point sampled from the uneven imported hull mesh. The latter made the people visibly sit
  // at different heights and could pull an individual sailor into the cockpit. Preserve the proven
  // visual rail line while the separate rules geometry continues to serve measurement purposes.
  // A shallow visual rail profile: these are HIP CENTRE coordinates, not the rail itself.  A
  // sailor's torso is about 0.17 m wide, so putting its centre on the rail pushed half the body
  // through the topsides.  Keep the back flush with the rail by seating each centre 0.17–0.20 m
  // inboard; the bow seat remains slightly farther out than the progressively narrower aft seats.
  const LIVE_RAIL_BOW_X_M = 0.82, LIVE_RAIL_AFT_INSET_PER_SEAT_M = 0.020;
  const LIVE_RAIL_BOW_Y_M = 0.85, LIVE_RAIL_AFT_Y_STEP_M = 0.017;
  // Seat the procedural crew in the approved visual master. This rendering asset and the physical
  // tracker/rules envelope intentionally have separate frames; forcing physical tracker positions
  // onto the visual mesh put the crew behind its stern in Race 99.
  const { helmZ, crewSeatPitchM, crewCount, tillerGripZ } = J80_GEOMETRY.cockpit;
  const zs = Array.from({ length: crewCount }, (_, i) =>
    helmZ - i * crewSeatPitchM); // aft (helm) -> forward
  // The HELMSMAN'S TILLER EXTENSION — a carbon stick from the model tiller's grip end to the
  // helm's aft hand, so the aftmost figure visibly steers the boat. The grip point is measured
  // from the j80 asset in the normalized boat frame: the (baked-in) tiller runs at x ≈ -0.15
  // from the rudder head (z ≈ 2.9) forward to its grip end at (y 0.68, z 1.55). The stick is
  // re-spanned every frame in animate(), so it follows the working arm — and swaps hands with
  // the helm when the crew cross on a tack.
  const TILLER_GRIP = new THREE.Vector3(-0.15, 0.68, tillerGripZ);
  const grip = TILLER_GRIP.clone();          // live grip point — swings with the tiller (setTiller)
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 1, 6),
                               new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.5 }));
  stick.castShadow = true;
  stick.position.copy(grip);
  group.add(stick);
  const _hv = new THREE.Vector3(), _dv = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
  const crew = zs.map((z, i) => {
    const p = _person(vestMat, looks[i]);
    p.group.name = i === 0 ? 'crewHelm' : `crew${i + 1}`;
    p.isHelm = (i === 0);
    // The imported visual master reverses the apparent fore-and-aft rise relative to its source
    // order. Keep the visually calibrated seat index explicit rather than assuming tracker axes.
    p.forwardSeatIndex = i;
    p.z = z;
    p.ease = 0.06 + 0.015 * (zs.length - 1 - i);             // forward crew cross a touch quicker
    group.add(p.group);
    return p;
  });
  let targetSide = 1, roleTargets = null;
  const seat = () => {
    for (const c of crew) {
      const mappedSeat = point(LIVE_RAIL_BOW_X_M - c.forwardSeatIndex * LIVE_RAIL_AFT_INSET_PER_SEAT_M,
        LIVE_RAIL_BOW_Y_M + c.forwardSeatIndex * LIVE_RAIL_AFT_Y_STEP_M, c.z);
      c.railX = mappedSeat.x;
      c.curX = c.curX === undefined ? targetSide * c.railX
                                    : Math.sign(c.curX || 1) * Math.min(Math.abs(c.curX), c.railX);
      c.group.position.set(c.curX, mappedSeat.y, mappedSeat.z);
      c.group.rotation.y = (Math.sign(c.curX) || 1) * Math.PI / 2;   // face inboard
    }
  };
  seat();
  return {
    group, crew, helm: crew[0],
    setPhysicalFrame(frame) {
      physicalFrame = frame;
      for (const c of crew) c.curX = undefined;
      const mapped = point(-0.15, 0.68, tillerGripZ);
      TILLER_GRIP.set(mapped.x, mapped.y, mapped.z); grip.copy(TILLER_GRIP); seat();
    },
    placeOnDeck() { seat(); },                                // retain one common, proven live rail line
    setRoleTargets(values) { roleTargets=values; },
    setSide(sign) { targetSide = sign >= 0 ? 1 : -1; },      // set the TARGET rail; animate eases across
    // The tiller steers: swing the grip end about the rudder stock (aRad matches the rudder's
    // normalized-frame rotation, stock = {x, z} in the boat frame) so the extension stick — and
    // with it the helm's reach — follows the working tiller instead of a fixed point.
    setTiller(aRad, stock) {
      const dx = TILLER_GRIP.x - stock.x, dz = TILLER_GRIP.z - stock.z;
      grip.set(stock.x + dx * Math.cos(aRad) + dz * Math.sin(aRad), TILLER_GRIP.y,
               stock.z - dx * Math.sin(aRad) + dz * Math.cos(aRad));
    },
    animate(t, heelDeg, steps = 1) {
      const lean = Math.min(0.55, Math.abs(heelDeg || 0) / 24);
      crew.forEach((c, i) => {
        const tgtX = targetSide * (roleTargets?.[i] ?? 1) * c.railX;
        // Retain every easing step exactly; only the final visible limb pose needs evaluation.
        for (let step = 0; step < steps; step++) c.curX += (tgtX - c.curX) * c.ease;
        c.group.position.x = c.curX;
        const s = Math.sign(c.curX) || targetSide;
        // keep facing INBOARD from whichever side they're on — eased, so they turn as they cross
        const tgtYaw = s * Math.PI / 2;
        // A half-turn while the people cross tacks transiently pointed one of them down the boat.
        // The result looked like the forward crew member was facing the wrong way in a static
        // broadcast frame. Keep every seated sailor facing inboard; the lateral crossing motion
        // already communicates the manoeuvre without that distracting intermediate pose.
        c.group.rotation.y = tgtYaw;
        // hike: the torso leans BACK (outboard over the water) as the heel builds, from a slight
        // seated hunch in flat water; small per-sailor sway so nobody sits statue-still. With the
        // chest facing inboard, "back" is the local +X pitch axis (hips.rotation.x).
        c.hips.rotation.x = -0.14 + lean * 0.95 + 0.05 * Math.sin(t * 1.4 + i * 2.1);
        c.head.rotation.y = 0.45 * Math.sin(t * 0.6 + i * 1.7);          // look around
        c.head.rotation.x = -0.06 + 0.05 * Math.sin(t * 0.83 + i);
        if (c.isHelm) {
          // the AFT arm (local -X when on starboard, +X on port) holds the tiller extension:
          // reaching down across the body toward the grip, slowly WORKING fore-and-aft so the
          // stick visibly steers; the other forearm rests on the knees like the rest of the crew
          const aft = c.arms[s > 0 ? 0 : 1], fore = c.arms[s > 0 ? 1 : 0];
          aft.g.rotation.set(0.9 + 0.18 * Math.sin(t * 0.55), 0,
                             -aft.sx * (0.25 + 0.06 * Math.sin(t * 0.9)));
          aft.elbow.rotation.x = 0.35;                       // just short of straight to the stick
          fore.g.rotation.set(0.25, 0, fore.sx * 0.32);
          fore.elbow.rotation.x = 1.05;
          // span the extension stick from the tiller grip to the helm's steering hand (both in
          // the crew-root = boat frame). getWorldPosition refreshes the hand path only.
          aft.hand.getWorldPosition(_hv);
          group.worldToLocal(_hv);
          _dv.subVectors(_hv, grip);
          const len = _dv.length() || 1;
          stick.position.copy(grip).addScaledVector(_dv, 0.5);
          stick.quaternion.setFromUnitVectors(_up, _dv.normalize());
          stick.scale.set(1, len, 1);
        } else {
          for (let k = 0; k < c.arms.length; k++) {          // idle: forearms on knees, tiny drift
            c.arms[k].g.rotation.x = 0.25 + 0.06 * Math.sin(t * 1.1 + i + k * 2.4);
          }
        }
      });
    },
  };
}

// Build one boat. `teamColor` (hex) tints the JIB only — per TRWC SI 8.2 boats are identified by
// jib colour + number, so the main stays plain supplied sailcloth and the jib carries the ID colour
// (the spinnaker, when it ever flies, matches the jib). `sailNumber` is stamped on the main + jib
// (both sides). `opts.hullNumber` independently identifies the physical hull in its livery; it
// defaults to `sailNumber` for ordinary boats. `bibCode` (a flags.js nation code, or null) is the
// race bib the crew wear on their vests. `opts.hullLivery` picks the hull PAINT SCHEME — per the
// root CLAUDE.md livery rule the
// look is USER/EVENT data, not a product constant: the event's config names its scheme
// (`presentation.hullLivery`, flowing feed meta → scene.js → here). Known schemes: `'gsys'` — the
// GSYS fleet's racing paint (black bow/stern fields + yellow number + anchor, liveryArt above);
// TRWC 2026 races GSYS's hulls, so both those events bind to it. Absent/unknown → plain white
// hull, no projection.
// Existing player and preview imports resolve to the same current racing hull.
export { createParametricRaceJ80 as createJ80 } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/parametric_j80.js';

// Keep the original UV projection as the source of event-specific identity materials.
export function createJ80IdentityDonor(teamColor, sailNumber, bibCode, opts = {}) {
  const hullNumber = opts.hullNumber ?? sailNumber;
  const hullLivery = opts.hullLivery ?? null;
  const sternMarkAsset = opts.sternMarkAsset ?? null;
  const showJibNumber = opts.showJibNumber !== false;
  const physicalProof = opts.visualGeometry === J80_PHONE_FRAME_PROOF;
  if (opts.visualGeometry != null && !physicalProof) throw new Error('Unknown J/80 visual geometry profile');
  // A team may present a special bib at the masthead while still racing under its national sail
  // flag.  The event supplies that distinction (for example a defending champion's gold bib and
  // its home nation's flag); do not let the generic boat renderer invent either identity.
  const sailFlagCode = opts.sailFlagCode || bibCode;
  const identityStreamer = opts.identityStreamer || null;
  // This is an event safety policy, not a camera preference.  Keeping it in the boat API as well
  // as the scene prevents an asynchronous race hand-over from ever briefly hoisting a prohibited
  // downwind sail while its next feed header is being applied.
  const noDownwindSails = opts.noDownwindSails === true;
  // Sail artwork is event data. `plain` removes a fleet's supplied motif; `{main, jib}` may name
  // approved local assets later without entangling a visual skin with hull or rig geometry.
  const sailPlan = opts.sailPlan ?? 'class';
  const sailArtEnabled = (which) => sailPlan !== 'plain' && !(sailPlan && sailPlan[which] === 'plain');
  const sailArtFile = (which, fallback) => (
    sailPlan && typeof sailPlan === 'object' && typeof sailPlan[which] === 'string'
      ? sailPlan[which] : fallback
  );
  const root = new THREE.Group(), heading = new THREE.Group();
  // This superseded hull is a material and joint donor. Its meshes may be
  // inspected and selected parts cloned, but the donor itself must never draw.
  root.visible = false;
  const trim = new THREE.Group(), heel = new THREE.Group();
  let hydrationCancelled = false;
  root.add(heading); heading.add(trim); trim.add(heel);
  heading.position.y = -J80_WATERLINE_SINK_M;
  let labelY = 11.0;   // sensible default until the model resolves (masthead ≈ 11 m)
  // MASTHEAD ANCHOR: an invisible node EXACTLY at the mast tip (labelY carries +1 m of label
  // clearance — subtracted here; reviewer: fix the bug to the tip itself), INSIDE the heel group —
  // so anything attached to it follows the heading AND the heel like a real masthead fitting.
  // Its world position is read per frame via getWorldPosition (scene owns the sprites).
  const masthead = new THREE.Object3D();
  masthead.position.set(0, labelY - 1.0, 0);
  heel.add(masthead);
  // A model-space attachment at the actual stem. The intact visual hull is anchored to this
  // phone-relative point as a complete assembly. Overlays that must touch the rendered bow
  // (for example the broadcast lead/margin fronts) read this node after heading and heel have
  // been applied. Deriving the same point independently from GNSS position/course creates two
  // interpolation paths and an avoidable elastic offset on noisy low-rate tracks.
  const bow = new THREE.Object3D();
  bow.name = 'broadcastBowAnchor';
  bow.position.set(0, 0, -J80_GEOMETRY.tracker.bowFromTrackM);
  heel.add(bow);
  // This is populated only after the imported asset has loaded. Its position is derived from the
  // restored model's rudder edge, never from a nominal LOA, transom offset or phone survey.
  const aftermost = new THREE.Object3D();
  aftermost.name = 'rulesAftermostAnchor';
  aftermost.userData.ready = false;
  heel.add(aftermost);
  // (Cabin blackout: handled by the INTERIOR SHELL built into the template — a BackSide liner of
  // the hull itself plus a dark bilge floor at the waterline; see loadTemplate. The old measured
  // blackout box under the coachroof is gone: it read as a grey slab and still leaked the sea.)

  // CREW: four sailors seated on the windward side deck, the aftmost working the tiller (+Z =
  // stern after the template's bow normalization). Attached to `heel` so they lean with the boat;
  // re-seated on the hull's measured sheer line once the template resolves (placeOnDeck below).
  // Their bib T-shirts carry the nation singlet, so a close deck shot is still colour-coded.
  const crew = buildCrew(bibCode);
  heel.add(crew.group);
  let sails = null, mainP = null, jibP = null, jibAxis = null, jibNeutralAngle = 0;   // sail group + pivots, once loaded
  let spinP = null, spinAxis = null, spinMirror = null, bowsprit = null;   // spinnaker pivot/axis/mirror + bowsprit, once loaded
  // Rebound to the cloned model when its asynchronous load completes.  Keeping the policy action
  // here lets the public API enforce it both before and after that point.
  let setKiteVisible = () => {};
  let renderedLiveryFrame = null;
  let guardrail = null;                          // the split-off lifelines (hidden — none at TRWC)
  let rudderP = null;                            // the split-off steering gear's pivot, once loaded
  let renderedRulesGeometry = null;              // immutable footprint measured from the restored asset
  // Fine wire rigging looks convincing in a close boat shot, but a 24 mm forestay projects to a
  // fraction of a pixel in an overview.  At that size temporal AA cannot distinguish it from a
  // moving dashed line, so the scene may temporarily suppress these details based on projected
  // boat size.  Keep the physical rig intact for every close-up.
  let fineRigDetails = [], fineRigVisible = true;
  const mainSailUs = [], jibSailUs = [];         // live deform uniforms, split so each sail fills to its own leeward side
  // Per-boat flutter phase (deterministic from the sail number) so the fleet doesn't flap in lockstep.
  const sailPhase = ((Number(sailNumber) || 0) * 2.39996) % (2 * Math.PI);   // golden-angle spread

  loadTemplate().then((template) => scheduleBoatHydration(() => {
    if (hydrationCancelled) return;
    const { tpl, labelY: ly, mastX, mastZ, deckAt, liveryFrame, rulesGeometry } = template;
    crew.placeOnDeck(deckAt);                 // seat the crew on the hull's measured deck edge
    const model = tpl.clone(true);            // clone shares geometry + materials (cheap per boat)
    // Give every boat its own deform sail materials (independent uniforms). Per SI 8.2 the boat's
    // ID colour lives on the JIB alone: the jib gets a tinted material, the MAIN keeps the plain
    // supplied sailcloth (its own material so its uniforms still animate). Hull/boom stay as-is.
    let mainSail = null, jibSail = null;
    const underJib = (o) => {
      for (let p = o.parent; p; p = p.parent) if (p.name === 'jibPivot') return true;
      return false;
    };
    // Sail-number shader projection: the digits are sampled over a chord/span box directly in the
    // sail material (no decal planes), sized un-stretched via the sail's physical proportions.
    const numberTextures = sailNumber != null && String(sailNumber).length
      ? { jib: showJibNumber ? sailNumberTexture(sailNumber) : null,
          main: sailNumberTexture(sailNumber, { dark: true }) }
      : null;
    const numBoxFor = (o, s0, s1, cc, style = 'jib') => {
      const numInfo = numberTextures?.[style];
      if (!numInfo) return null;
      const dims = o.geometry.userData.clothDims;
      const halfC = Math.min(0.42, 0.5 * (s1 - s0) * numInfo.aspect * (dims ? dims.spanLen / dims.chordLen : 1.5));
      return { tex: numInfo.tex, box: [cc - halfC, s0, cc + halfC, s1] };
    };
    const flagBoxFor = (o) => {
      const flag = sailFlagTexture(sailFlagCode, identityStreamer);
      if (!flag) return null;
      const dims = o.geometry.userData.clothDims;
      if (!dims) return null;
      // 1.0 m × 0.7 m at the lower luff. Convert the real dimensions to the sail's normalized
      // chord/span coordinate system, preserving the requested size on every import scale.
      const h = Math.max(0.07, Math.min(0.20, 0.70 / Math.max(0.01, dims.spanLen)));
      const w = Math.max(0.10, Math.min(0.42, h * flag.aspect * dims.spanLen / Math.max(0.01, dims.chordLen)));
      const x0 = 0.10, y0 = 0.11;
      return { tex: flag.tex, box: [x0, y0, Math.min(0.96, x0 + w), Math.min(0.96, y0 + h)] };
    };
    const mainIdentityNumberBoxFor = (o) => {
      // The number and national flag form a single lower-luff identity band.  Align their vertical
      // centres from the flag's measured physical box rather than maintaining two magic y values:
      // this stays true for every national flag aspect ratio and every imported sail scale.
      const flag = flagBoxFor(o);
      if (!flag) return numBoxFor(o, 0.11, 0.29, 0.58, 'main');
      const center = (flag.box[1] + flag.box[3]) * 0.5;
      const numberHeight = 0.18;
      const y0 = Math.max(0.04, Math.min(0.96 - numberHeight, center - numberHeight * 0.5));
      return numBoxFor(o, y0, y0 + numberHeight, 0.58, 'main');
    };
    let liveryMat = null;
    model.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      // the HULL gets this boat's livery-projecting material (shared base material cloned once
      // per boat — the number in the artwork comes from the physical hull identity), but only when the event's
      // paint scheme asks for it — the graphics are the GSYS fleet's, not every J/80's
      if (o.name === 'hull' && liveryFrame
          && (hullLivery === 'gsys' || hullLivery === 'round-bow-number-stern-mark')) {
        o.material = (Array.isArray(o.material) ? o.material : [o.material]).map((mm) => {
          if (!mm || mm.name !== 'J_04580_base') return mm;
          if (!liveryMat) {
            const texture = hullLivery === 'gsys'
              ? (flip) => liveryTexture(hullNumber, flip)
              : (flip) => roundBowNumberLiveryTexture(hullNumber, flip, sternMarkAsset);
            liveryMat = applyLivery(mm, texture(false), texture(true), liveryFrame);
          }
          return liveryMat;
        });
      }
      if (!o.userData.isSail) return;
      if (o.userData.isSpinnaker) {
        // The sail atlas paints the spinnaker BLUE (the main + jib are white), so tinting it by the boat
        // colour yields a different hue than the jib. Drop the diffuse map so the kite renders as the clean
        // boat colour — the SAME colour as the jib. (Normal/roughness maps stay for the cloth shading.)
        const spinMat = makeSailDeformMaterial(o.material, numBoxFor(o, 0.55, 0.7, 0.5), null,
          o.geometry.userData.clothDims);
        spinMat.map = null;
        if (teamColor != null) spinMat.color = new THREE.Color(teamColor);
        spinMat.userData.sailUniforms.uPhase.value = sailPhase;
        o.material = spinMat;
        return;
      }
      if (underJib(o)) {
        if (!jibSail) {
          // jib artwork (luff on the LEFT in the drawing); the shader multiplies it by the
          // material colour, so the team tint still owns the jib per SI 8.2
          jibSail = makeSailDeformMaterial(o.material, numBoxFor(o, 0.17, 0.36, 0.5),
                                           sailArtEnabled('jib') ? sailArt(sailArtFile('jib', 'jibsail_art.webp'), [0.27, 0.07, 0.56, 0.89], false) : null,
                                           o.geometry.userData.clothDims);
          if (teamColor != null) jibSail.color = new THREE.Color(teamColor);
          jibSail.userData.sailUniforms.uPhase.value = sailPhase;
          jibSailUs.push(jibSail.userData.sailUniforms);
        }
        o.material = jibSail;
      } else {
        if (!mainSail) {
          // the MAIN carries the supplied sail-plan artwork (5 % translucent cloth; the drawing
          // has its luff on the RIGHT → flipU)
          // Keep the black mainsail number beside the flag, low on the luff and exactly aligned
          // with it.  The jib retains its independent, higher white number: the two markings serve
          // different visual jobs.
          mainSail = makeSailDeformMaterial(o.material, mainIdentityNumberBoxFor(o),
                                            sailArtEnabled('main') ? sailArt(sailArtFile('main', 'mainsail_art.jpg'), [0.07, 0.07, 0.795, 0.908], true) : null,
                                            o.geometry.userData.clothDims, flagBoxFor(o));
          mainSail.transparent = true; mainSail.opacity = 0.95;
          mainSail.userData.sailUniforms.uPhase.value = sailPhase;
          mainSailUs.push(mainSail.userData.sailUniforms);
        }
        o.material = mainSail;
      }
    });
    let proofFrame = null;
    if (physicalProof) {
      proofFrame = phoneFrameVisualTransform(template.visualFrame);
      // Keep all original rig/hull attachment transforms together. Only the neutral rudder's
      // aft-of-transom chord is adjusted to the existing 0.34 m physical contract.
      const rudder = model.getObjectByName('rudder');
      if (!rudder) throw new Error('J/80 phone-frame proof requires the extracted rudder');
      rudder.geometry = rudder.geometry.clone();
      const vertices = rudder.geometry.attributes.position;
      const transomZ = J80_GEOMETRY.sourceAsset.hullTransomZ;
      for (let i = 0; i < vertices.count; i++) {
        const z = vertices.getZ(i);
        if (z < transomZ) vertices.setZ(i, transomZ + (z - transomZ) * proofFrame.rudderAftScale);
      }
      vertices.needsUpdate = true;
      rudder.geometry.computeVertexNormals();
      rudder.geometry.computeBoundingBox(); rudder.geometry.computeBoundingSphere();
      model.scale.multiply(new THREE.Vector3(proofFrame.xScale, proofFrame.yScale, proofFrame.zScale));
      model.position.set(0, proofFrame.yOffset, proofFrame.zOffset);
      crew.setPhysicalFrame(proofFrame);
      const pivot = model.getObjectByName('rudderPivot');
      if (pivot?.userData.stockN) {
        const stock = pivot.userData.stockN;
        pivot.userData.stockN = proofFrame.point(stock.x, 0, stock.z);
      }
      root.userData.visualGeometryProfile = J80_PHONE_FRAME_PROOF;
    }
    heel.add(model); labelY = proofFrame ? proofFrame.point(0, ly - 1, 0).y + 1 : ly;
    model.name = 'j80VisualMaster';
    renderedLiveryFrame = liveryFrame ? { ...liveryFrame } : null;
    renderedRulesGeometry = rulesGeometry;
    aftermost.position.set(0, 0, rulesGeometry.aftermostFromTrackerM);
    aftermost.userData.ready = true;
    fineRigDetails = ['forestay', 'forestayHound']
      .map((name) => model.getObjectByName(name))
      .filter(Boolean);
    for (const o of fineRigDetails) o.visible = fineRigVisible;
    const mastPoint = proofFrame ? proofFrame.point(mastX || 0, ly - 1, mastZ || 0)
      : { x: mastX || 0, y: ly - 1, z: mastZ || 0 };
    masthead.position.set(mastPoint.x, mastPoint.y, mastPoint.z);   // re-seat at the REAL mast tip (fore-aft + height), not the hull centre (reviewer)
    sails = model.getObjectByName('sails');
    mainP = model.getObjectByName('mainPivot');
    jibP = model.getObjectByName('jibPivot');
    jibAxis = jibP && jibP.userData.axis ? new THREE.Vector3().copy(jibP.userData.axis) : null;
    jibNeutralAngle = Number(jibP?.userData.neutralAngle) || 0;
    spinP = model.getObjectByName('spinPivot');
    spinMirror = model.getObjectByName('spinMirror');
    spinAxis = spinP && spinP.userData.axis ? new THREE.Vector3().copy(spinP.userData.axis) : null;
    bowsprit = model.getObjectByName('bowsprit');
    guardrail = model.getObjectByName('guardrail');
    rudderP = model.getObjectByName('rudderPivot');
    // The source asset contains a separate asymmetric sail.  It must never survive an event-level
    // no-downwind-sails policy, including during a delayed model load or a race hand-over.
    setKiteVisible = (visible) => {
      if (spinP) spinP.visible = visible;
      if (sails) sails.traverse((o) => {
        if (o.userData?.isSpinnaker || o.name === 'spinPivot' || o.name === 'spinMirror') o.visible = visible;
      });
    };
    setKiteVisible(false);                     // spinnaker stowed by default — opt in via setSpinnaker()

    // (Sail numbers are projected in the sail shader — see makeSailDeformMaterial/numBoxFor — so
    // they ride ON the deforming cloth and can never hang outside the sail. No decal planes.)
  })).catch((e) => console.error('[j80] model load failed:', e));

  return {
    group: root,
    cancelHydration() { hydrationCancelled = true; },
    get ready() { return sails !== null; },        // hull/sail template has resolved and joined the boat
    get labelY() { return labelY; },
    masthead,                                      // heel-following anchor at the mast tip (label mount)
    bow,                                           // rendered stem anchor for attached broadcast graphics
    aftermost,                                     // restored model's centred-rudder trailing-edge anchor
    get rulesGeometry() { return renderedRulesGeometry; },
    // Read-only diagnostic geometry for browser-level livery acceptance.  Exposing the measured
    // projection frame lets the release gate reject a degenerate stem-to-stern mapping without
    // reaching into shader internals or maintaining a second asset parser.
    get liveryFrame() { return renderedLiveryFrame ? { ...renderedLiveryFrame } : null; },
    // The imported master carries its rigid mast in the hull mesh. These are
    // component references for presentation checks, not physical-state evidence.
    get presentationComponents() {
      const hull = root.getObjectByName('hull');
      return {hull,rig:hull,main:mainP,jib:jibP,spinnaker:spinP,rudder:rudderP,crew:crew.group};
    },
    get sails() { return sails; },                 // the separated sail group (null until loaded)
    setHeading(deg) { heading.rotation.y = -THREE.MathUtils.degToRad(deg); },
    setHeelAngle(deg) { heel.rotation.z = THREE.MathUtils.degToRad(deg); },
    // Positive boat-frame trim raises the bow. The J/80 template's bow points toward local -Z, so
    // positive rotation about local X has the same bow-up convention as calibrated pose output.
    setTrimAngle(deg) { trim.rotation.x = THREE.MathUtils.degToRad(deg); },
    setSailsVisible(v) { if (sails) sails.visible = v !== false; },
    // A distance/projection LOD hook owned by scene.js. It affects only sub-pixel wire details,
    // never the hull, mast, sails, boom or standing rig geometry needed to read the boat.
    setFineRigVisible(v) {
      fineRigVisible = v !== false;
      for (const o of fineRigDetails) o.visible = fineRigVisible;
    },
    // RUDDER + TILLER steer with the helm: +deg = a turn to STARBOARD (blade trailing edge to
    // starboard, tiller across to port), the sign convention of a compass course increasing.
    // The crew's tiller-extension grip swings with the tiller so the helmsman visibly steers.
    setRudderAngle(deg) {
      if (!rudderP) return;
      const a = THREE.MathUtils.degToRad(Math.max(-35, Math.min(35, deg || 0)));
      rudderP.rotation.y = a;
      if (rudderP.userData.stockN) crew.setTiller(a, rudderP.userData.stockN);
    },
    // MAIN trims about the mast (the boom swings with it); JIB rotates about the forestay so its
    // head stays at the masthead and only the clew sheets in/out.
    setMainSailAngle(deg) { if (mainP) mainP.rotation.y = -THREE.MathUtils.degToRad(deg); },
    setJibAngle(deg) {
      // Start from the source asset's one-time geometric centre correction, then use the original
      // fixed handedness on both tacks. No moving sail position participates in this calculation.
      if (jibP && jibAxis) {
        jibP.quaternion.setFromAxisAngle(jibAxis, jibNeutralAngle - THREE.MathUtils.degToRad(deg));
      }
      // Spinnaker swings on its luff by the jib MAGNITUDE, then mirrors across the midline for port —
      // so the port kite is the mirror image of the starboard one and its belly stays convex either way.
      if (spinP && spinAxis) spinP.quaternion.setFromAxisAngle(spinAxis, THREE.MathUtils.degToRad(Math.abs(deg)));
      if (spinMirror) spinMirror.scale.x = deg > 0 ? -1 : 1;
    },
    // Cloth shape on top of the trim rotation: fill (0..1) bellies the sail, luff (0..1) makes it
    // flutter, and each sail gets its OWN leeward sign. This matters on every tack/gybe and also
    // when a jib is winged out: its belly and leech twist must follow its actual sheeted side, not
    // merely copy the mainsail.
    setSailDynamics(fill, luff, mainCamberSign, timeSec, jibCamberSign = mainCamberSign) {
      for (const u of mainSailUs) {
        u.uFill.value = fill;
        u.uLuff.value = luff;
        u.uCamberSign.value = mainCamberSign;
        u.uTime.value = timeSec;
      }
      for (const u of jibSailUs) {
        u.uFill.value = fill;
        u.uLuff.value = luff;
        u.uCamberSign.value = jibCamberSign;
        u.uTime.value = timeSec;
      }
    },
    // CREW (a sim/demo feature — hidden by default so production is unchanged). setCrewVisible turns
    // the helmsman + hikers on; setCrewSide puts them to windward; setCrewMotion animates them.
    setCrewVisible(v) { crew.group.visible = v === true; },
    setCrewRoleTargets(values) { crew.setRoleTargets(values); },
    setCrewSide(sign) { crew.setSide(sign); },
    setCrewMotion(timeSec, heelDeg, steps = 1) { if (crew.group.visible) crew.animate(timeSec, heelDeg, steps); },
    // Lifelines are OFF by default — the TRWC race boats don't carry them. This puts them back.
    setGuardrailVisible(v) { if (guardrail) guardrail.visible = v === true; },
    // Fly the (asymmetric) spinnaker: shows the kite + the bowsprit it tacks to ("the bom") and drops
    // the jib (you don't carry both). Off → kite + bom stowed, jib back up. The HULL is untouched.
    setSpinnaker(v) {
      const on = v === true && !noDownwindSails;
      setKiteVisible(on);
      if (bowsprit) bowsprit.visible = on;
      if (jibP) jibP.visible = !on;
    },
  };
}
