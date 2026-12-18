import {createTerrainAssetHandler} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/terrain_asset_handler.js';
import {installDistanceCityDetail} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/distance-city-detail.js';
import {installStaleTileWork} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/stale-tile-work.js';
import {raceWaterPolygon,RACE_WATER_DECLARATIONS,RACE_WATER_FRAGMENT} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/race-water-clip.js';
import {AdaptiveCityBudget} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/adaptive-city-budget.js';
import {TileParseBudget} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/tile-parse-budget.js';
import {renderPolicy} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/render-policy.js';
import {choosePerformanceProfile} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/performance-profile.js';
import {installTileStreamBudget} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/tile-stream-budget.js';
import { PROJECTED_WATER_DECLARATIONS, PROJECTED_WATER_FRAGMENT } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/venue_water_projected_v1.js';
import { proofWaterWorldTranslation } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visual_water_level_v2.js';
import * as THREE from 'three';

// cesium-config.js is gitignored (holds the ion token) and may be absent in a deploy (e.g. the headless
// gateway from a git bundle). A STATIC import of a missing file 404s and breaks the whole module graph
// (scene never inits), so it's imported dynamically inside addCesiumWorld with a fallback to no-token
// (→ stylised water). Ship a real cesium-config.js for photoreal terrain; without it the demo still runs.

// Cesium ion world (Cesium World Terrain + satellite imagery) loaded INTO the
// existing Three.js scene via 3DTilesRendererJS — not a separate CesiumJS globe.
// The whole ECEF tileset is transformed so the course centre (lat/lon, sea
// level) sits at the scene origin with our axes (x=east, y=up, z=-north), so the
// boats (in local metres) float on the real sea surface.

const PKG = 'https://esm.sh/3d-tiles-renderer@0.4.27';     // pinned; uses our three via ?external=three
const A = 6378137.0, F = 1 / 298.257223563, E2 = F * (2 - F);
// The package default (16 px) over-refines a moving broadcast view: at 1080p/1440p a large sweep can
// select and composite thousands of city meshes in one frame even though their extra detail is below
// the motion blur. Twenty-four retains close landmark detail and keeps fast authored moves bounded.
const STREAMED_WORLD_ERROR_TARGET = 24;
// A high, continuously moving waiting panorama cannot reveal the finest city LOD, but selecting it
// at 1440p makes a dense heading upload enough new geometry to halt the programme. Use a motion LOD
// for that one shot, then restore race detail gradually beneath the opening presentation.
const STREAMED_WORLD_WAITING_ERROR_TARGET = 48;
const STREAMED_WORLD_DETAIL_RECOVERY_MS = 16000;
// OSM building tiles contain far more individual meshes than the terrain beneath them. Their skyline
// silhouette remains readable at a coarser screen-space error, so do not make a distant city consume
// the same detail budget as the water edge and course surface that the broadcast actually follows.
const STREAMED_WORLD_BUILDING_ERROR_MULTIPLIER = 2;

// Keep a bounded GPU/CPU tile cache. An unbounded-looking 1.5 GiB default was multiplied by terrain
// plus building sets and eventually forced Chromium to degrade the drawing buffer after a few minutes.
// `tilecache` remains an operator override, but cannot grow enough to destabilise a live source.
function setTileCache(tiles, mobileBudgetMiB = null) {
  const GiB = 2 ** 30;
  const req = parseFloat(new URLSearchParams(location.search).get('tilecache'));
  const cap = mobileBudgetMiB === null
    ? Math.min(1.2, Math.max(0.35, Number.isFinite(req) ? req : 0.65)) : mobileBudgetMiB / 1024;
  const c = tiles.lruCache;
  if (!c) return;
  c.maxBytesSize = cap * GiB;
  c.minBytesSize = cap * 0.8 * GiB;
  c.maxSize = Math.round(cap / 0.65 * 12000);  // scale item count with the byte budget
  c.minSize = Math.round(cap / 0.65 * 8000);
}

function ecef(lat, lon, h = 0) {
  const sl = Math.sin(lat), cl = Math.cos(lat), so = Math.sin(lon), co = Math.cos(lon);
  const N = A / Math.sqrt(1 - E2 * sl * sl);
  return new THREE.Vector3((N + h) * cl * co, (N + h) * cl * so, (N * (1 - E2) + h) * sl);
}

// ECEF -> local (x=east, y=up, z=-north) with (lat, lon, height h) at the origin.
// Anchoring at h = the local sea-level ellipsoidal height (~geoid undulation) puts
// the sea surface at y=0 so the boats float on it.
function ecefToLocalMatrix(lat, lon, h = 0) {
  const sl = Math.sin(lat), cl = Math.cos(lat), so = Math.sin(lon), co = Math.cos(lon);
  const east = new THREE.Vector3(-so, co, 0);
  const north = new THREE.Vector3(-sl * co, -sl * so, cl);
  const up = new THREE.Vector3(cl * co, cl * so, sl);
  const P = ecef(lat, lon, h);
  const m = new THREE.Matrix4();
  m.set(
    east.x, east.y, east.z, -east.dot(P),
    up.x, up.y, up.z, -up.dot(P),
    -north.x, -north.y, -north.z, north.dot(P),
    0, 0, 0, 1,
  );
  return m;
}

// Returns { update() } on success, or null if no token / load failure.
export async function addCesiumWorld(scene, camera, renderer, centerLat, centerLon, opts = {}) {
  const status = opts.onStatus || (() => {});
  const publicWorld = opts.publicWorld;
  let CESIUM_ION_TOKEN = '';
  // The ion token now sits BEHIND THE FEED'S GATE on the producer, so this fetch has to carry the
  // page's feed token — and a dynamic import is the one fetch that cannot: it sends no headers, and
  // its specifier is resolved against THIS module's URL, which has no query. So the token is put
  // into the specifier. A module URL with a query is still a module; it simply resolves to its own
  // instance, which is what we want anyway (a rotated token must not be served from a cache).
  // No token in the page (a local run, no VR_FEED_TOKEN) ⇒ the bare specifier, exactly as before.
  // World source: default to Google Photorealistic 3D Tiles (photoreal 3D BUILDINGS + terrain in one
  // tileset). Set worldAssetId='1' for bare Cesium World Terrain (DEM) + a draped satellite overlay.
  const worldAssetId = String(opts.worldAssetId ?? '1');         // '1' = Cesium World Terrain (DEM). Set
  //   worldAssetId='2275207' for Google Photorealistic 3D Tiles (3D buildings) — must be enabled on the ion account.
  const imageryAssetId = String(opts.imageryAssetId ?? '2');      // 2 = Bing Maps Aerial (only for bare terrain)
  try {
    status('loading 3d-tiles module…');
    // TWO plugin entry points, and the split is the library's own: `/core/plugins` holds the
    // renderer-agnostic ones (the ion/Google AUTH plugins, which only speak HTTP), `/plugins` the
    // three.js-specific ones (fade, image overlay). The auth plugins are still re-exported from
    // `/plugins` for compatibility, but constructing one from there prints "Plugin has been moved
    // to 3d-tiles-renderer/core/plugins" on every renderer — twice per scene here, since the OSM
    // buildings register their own. Verified against the pinned 0.4.27: `/core/plugins` exports
    // CesiumIonAuthPlugin and GoogleCloudAuthPlugin and nothing else we use.
    const [core, plugins, corePlugins] = await Promise.all([
      import(`${PKG}?external=three`),
      import(`${PKG}/plugins?external=three`),
      import(`${PKG}/core/plugins?external=three`).catch(() => ({})),
    ]);
    const { TilesRenderer } = core;
    const { ImageOverlayPlugin, CesiumIonOverlay, TilesFadePlugin, QuantizedMeshPlugin } = plugins;
    // …falling back to the deprecated export rather than losing the world if a future pin moves it
    // again: a warning in the console is survivable, a scene with no tiles is not.
    const CesiumIonAuthPlugin = corePlugins.CesiumIonAuthPlugin || plugins.CesiumIonAuthPlugin;

    const tiles = new TilesRenderer(publicWorld?.terrain || 'https://viewregatta-m1-stockholm.martin910266.chatgpt.site/world');
    const renderBudget=renderPolicy(opts.performanceRole||'producer');
    const mobile = renderBudget.mobile ? choosePerformanceProfile({mode:'light'}) : null;
    const separateBuildings = (publicWorld || worldAssetId === '1') && (opts.buildings ?? true);
    const cacheMiB = mobile ? 64 / (separateBuildings ? 2 : 1) : null;
    const detailTarget = mobile ? 96 : STREAMED_WORLD_ERROR_TARGET;
    const motionTarget = mobile ? 128 : STREAMED_WORLD_WAITING_ERROR_TARGET;
    const streamLimits = {maxInFlight: mobile ? 1 : 4, startsPerFrame: 1};
    const parseBudget=new TileParseBudget({intervalMs:renderBudget.cityParseIntervalMs,frameBudgetMs:renderBudget.cityParseFrameBudgetMs,maxWaitMs:renderBudget.cityParseMaxWaitMs});
    parseBudget.add(tiles.parseQueue);
    const adaptiveCity=renderBudget.role==='viewer-desktop'||opts.adaptiveCity===true ? new AdaptiveCityBudget({targetFps:renderBudget.role==='producer'?renderBudget.targetFps:30}) : null;
    const streamBudget=installTileStreamBudget(tiles,streamLimits);
    const staleWork=renderBudget.role!=='producer'||opts.adaptiveCity===true?installStaleTileWork(tiles):null;
    let staleBuildings=null;
    const distanceDetail=installDistanceCityDetail(tiles,()=>adaptiveCity?.factor??1);
    let buildingDistanceDetail=null;
    tiles.errorTarget = detailTarget;
    // Tile cache (3d-tiles-renderer LRU). The library defaults (~0.3/0.4 GiB byte budget, 6000/8000
    // tiles) are small for textured photoreal buildings: panning away evicts them, so returning to an
    // old view re-streams from scratch (the brief low-detail "blur" on return). Enlarge the budget so
    // revisited views stay resident and detailed. Cost is RAM + VRAM. Tune with ?tilecache=<GiB>
    // (default 0.65 GiB); it only raises the ceiling — the cache still only holds what's actually been seen.
    setTileCache(tiles, cacheMiB);
    if (publicWorld) {
      tiles.registerPlugin(new QuantizedMeshPlugin({ useRecommendedSettings: false }));
    } else {
      tiles.registerPlugin(new CesiumIonAuthPlugin({ apiToken: '', assetId: null, autoRefreshToken: true, assetTypeHandler: createTerrainAssetHandler(QuantizedMeshPlugin) }));
    }
    // Do not cross-fade terrain tiles in a sailing picture.  Adjacent LODs of aerial water can
    // carry slightly different imagery and alpha; blending them produces the changing dark/pale
    // polygon fields seen across the course.  A completed tile may replace its parent cleanly,
    // but the water must remain one stable surface while that happens.
    if (publicWorld || worldAssetId === '1') {                  // bare terrain → drape satellite imagery on it; the
      try {                                       // photoreal 3D tilesets are already textured, so skip it
        const overlay = publicWorld
          ? new plugins.WMTSTilesOverlay({url: publicWorld.imagery, levels: 18, projection: 'EPSG:3857', contentBoundingBox: publicWorld.bounds})
          : new CesiumIonOverlay({ apiToken: CESIUM_ION_TOKEN, assetId: imageryAssetId });
        tiles.registerPlugin(new ImageOverlayPlugin({ renderer, overlays: [overlay] }));
      } catch (e) {
        console.warn('[tiles] imagery overlay unavailable, terrain only:', e);
      }
    }
    // A DROPPED TILE IS NOT A DEAD WORLD, and the difference is the whole point of this handler.
    // Google's photoreal tiles answer 503 under load often enough to see it on a normal run; the
    // renderer re-requests on the next traversal and the picture fills in. This used to shout
    // `LOAD ERROR` into `status` for each one — the same channel that reports "OK — Cesium ion" —
    // so a single transient tile left the world permanently described as failed while it was
    // visibly streaming. What actually deserves that word is a world that never arrives: a bad or
    // unentitled ion token, a 401/403, the root tileset itself.
    let worldSeen = false, dropped = 0, lastReport = 0;
    tiles.addEventListener('load-error', (e) => {
      const code = e?.error?.status ?? e?.status
        ?? Number((/error code (\d+)/.exec(e?.error?.message || '') || [])[1]) ?? 0;
      const auth = code === 401 || code === 403;
      if (!worldSeen || auth) {                     // nothing has ever rendered → it is not coming
        console.warn('[tiles] load-error', e);
        status('LOAD ERROR: ' + ((e && (e.error?.message || e.message || e.url)) || 'see console'));
        return;
      }
      dropped++;                                    // the world is up; this tile will be re-requested
      const now = (typeof performance !== 'undefined' ? performance.now() : 0);
      if (now - lastReport > 10000) {               // one line per 10 s, not one per tile
        lastReport = now;
        console.info(`[tiles] ${dropped} tile(s) dropped so far (last ${code || 'network'}) — `
                     + 'transient, the renderer re-requests them; the world is up');
      }
    });
    // The DEM and its aerial imagery have no single reliable representation of open water.  Nearby
    // LOD tiles often disagree by metres on a lake surface, which is unacceptable in a broadcast:
    // it creates a second water polygon that cuts through boats, course graphics and the continuous
    // Three.js water. The venue owns one calibrated water plane; streamed terrain is clipped across
    // the whole declared competition polygon so a camera cannot reveal a second, differently
    // coloured or elevated water surface. The polygon is the exact water-only contest area: city
    // and shoreline geometry remain photoreal outside it.
    // The uniforms are shared by every streamed terrain material, allowing the mask to follow a
    // re-laid course without replacing the tileset or its material cache.
    const emptyWaterMask = new THREE.DataTexture(new Uint8Array([0]), 1, 1, THREE.RedFormat);
    emptyWaterMask.needsUpdate = true;
    let waterLevelOffsetM=0, maskCeilingM=8;
    const waterMaskUniforms = {
      uVrRaceWaterPoly:{value:Array.from({length:8},()=>new THREE.Vector2())},uVrRaceWaterCount:{value:0},
      uVrWaterProjected: {value:0},
      uVrCompetitionEnabled:{value:0},uVrCompetitionMask:{value:emptyWaterMask},uVrCompetitionDomain:{value:new THREE.Vector4(0,0,1,1)},
      uVrNativeVisibility:{value:0},uVrNativeDepth:{value:emptyWaterMask},
      uVrNativeSize:{value:new THREE.Vector2(1,1)},uVrNativeNearFar:{value:new THREE.Vector2(.1,10000)},
      uVrWaterProjection: {value:camera.projectionMatrix},
      uVrWaterView: {value:camera.matrixWorldInverse},
      uVrWaterSurfaceAware: {value:0},
      uVrWaterReferenceDelta: {value:0},
      uVrWaterHeightBand: {value:4},
      uVrWaterNormalMinY: {value:.93},
      uVrWaterMaskRaster: {value:emptyWaterMask},
      uVrWaterMaskRasterEnabled: {value:0},
      uVrWaterMaskBounds: { value: new THREE.Vector4(0, 0, 0, 0) },
      uVrWaterMaskEnabled: { value: 0 },
      // A rotated competition area must be masked as a polygon, not as its bounding rectangle.
      // Eight vertices cover all currently supported venue boundaries while keeping the terrain
      // shader branch fixed-size and cheap.
      uVrWaterMaskPoly: { value: Array.from({ length: 8 }, () => new THREE.Vector2()) },
      uVrWaterMaskPolyCount: { value: 0 },
      // Photogrammetry can lift open-water triangles and can also stream stale high-detail fragments
      // far above their low-LOD replacement. The event provides a ceiling covering that stack inside
      // its declared water-only polygon; otherwise those fragments return as moving dark polygons.
      uVrWaterMaskCeiling: { value: 8.0 },
    };
    const installWaterMask = (material) => {
      if (!material || material.userData?.vrWaterMaskInstalled) return;
      material.userData = material.userData || {};
      material.userData.vrWaterMaskInstalled = true;
      const previous = material.onBeforeCompile;
      material.onBeforeCompile = (shader, activeRenderer) => {
        previous?.(shader, activeRenderer);
        Object.assign(shader.uniforms, waterMaskUniforms);
        shader.vertexShader = `varying vec3 vVrWaterMaskWorld;\n${shader.vertexShader}`;
        shader.vertexShader = shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n  vVrWaterMaskWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;'
        );
        shader.fragmentShader = `varying vec3 vVrWaterMaskWorld;\nuniform vec4 uVrWaterMaskBounds;\nuniform vec2 uVrWaterMaskPoly[8];\nuniform float uVrWaterMaskPolyCount;\nuniform float uVrWaterMaskEnabled;\nuniform float uVrWaterMaskCeiling;\nuniform float uVrWaterSurfaceAware;\nuniform float uVrWaterReferenceDelta;\nuniform float uVrWaterHeightBand;\nuniform float uVrWaterNormalMinY;\nuniform sampler2D uVrWaterMaskRaster;\nuniform float uVrWaterMaskRasterEnabled;\n
          // Keep every uniform-array access statically indexed.  Several macOS/ANGLE drivers
          // accept the former dynamic polygon loop but intermittently compile a fallback shader
          // when streamed tiles change material.  That fallback is exactly what let individual
          // terrain-water triangles reappear as the moving dark/pale 'oil slick' fields.
          float vrMaskCross(vec2 a, vec2 b, vec2 p) {
            return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
          }
          bool vrMaskEdgeSet(vec2 p, float count) {
            float c01 = vrMaskCross(uVrWaterMaskPoly[0], uVrWaterMaskPoly[1], p);
            float c12 = vrMaskCross(uVrWaterMaskPoly[1], uVrWaterMaskPoly[2], p);
            float c23 = vrMaskCross(uVrWaterMaskPoly[2], uVrWaterMaskPoly[3], p);
            float c34 = vrMaskCross(uVrWaterMaskPoly[3], uVrWaterMaskPoly[4], p);
            float c45 = vrMaskCross(uVrWaterMaskPoly[4], uVrWaterMaskPoly[5], p);
            float c56 = vrMaskCross(uVrWaterMaskPoly[5], uVrWaterMaskPoly[6], p);
            float c67 = vrMaskCross(uVrWaterMaskPoly[6], uVrWaterMaskPoly[7], p);
            float c70 = vrMaskCross(uVrWaterMaskPoly[7], uVrWaterMaskPoly[0], p);
            float c20 = vrMaskCross(uVrWaterMaskPoly[2], uVrWaterMaskPoly[0], p);
            float c30 = vrMaskCross(uVrWaterMaskPoly[3], uVrWaterMaskPoly[0], p);
            float c40 = vrMaskCross(uVrWaterMaskPoly[4], uVrWaterMaskPoly[0], p);
            float c50 = vrMaskCross(uVrWaterMaskPoly[5], uVrWaterMaskPoly[0], p);
            float c60 = vrMaskCross(uVrWaterMaskPoly[6], uVrWaterMaskPoly[0], p);

            bool pos = c01 >= 0.0 && c12 >= 0.0;
            bool neg = c01 <= 0.0 && c12 <= 0.0;
            if (count < 3.5) return (pos && c20 >= 0.0) || (neg && c20 <= 0.0);
            pos = pos && c23 >= 0.0; neg = neg && c23 <= 0.0;
            if (count < 4.5) return (pos && c30 >= 0.0) || (neg && c30 <= 0.0);
            pos = pos && c34 >= 0.0; neg = neg && c34 <= 0.0;
            if (count < 5.5) return (pos && c40 >= 0.0) || (neg && c40 <= 0.0);
            pos = pos && c45 >= 0.0; neg = neg && c45 <= 0.0;
            if (count < 6.5) return (pos && c50 >= 0.0) || (neg && c50 <= 0.0);
            pos = pos && c56 >= 0.0; neg = neg && c56 <= 0.0;
            if (count < 7.5) return (pos && c60 >= 0.0) || (neg && c60 <= 0.0);
            return (pos && c67 >= 0.0 && c70 >= 0.0) || (neg && c67 <= 0.0 && c70 <= 0.0);
          }
          ${shader.fragmentShader}`;
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `bool vrWaterMaskInside = vVrWaterMaskWorld.x >= uVrWaterMaskBounds.x &&
              vVrWaterMaskWorld.x <= uVrWaterMaskBounds.y &&
              vVrWaterMaskWorld.z >= uVrWaterMaskBounds.z &&
              vVrWaterMaskWorld.z <= uVrWaterMaskBounds.w;
            if (uVrWaterMaskPolyCount > 2.5) {
              vrWaterMaskInside = vrMaskEdgeSet(vVrWaterMaskWorld.xz, uVrWaterMaskPolyCount);
            }
            if(uVrWaterMaskRasterEnabled > 0.5 && vrWaterMaskInside){
              vec2 uv=(vVrWaterMaskWorld.xz-uVrWaterMaskBounds.xz)/(uVrWaterMaskBounds.yw-uVrWaterMaskBounds.xz);
              vrWaterMaskInside=texture2D(uVrWaterMaskRaster,uv).r>.99;
            }
            if(uVrWaterSurfaceAware > .5){
              vec3 faceNormal=normalize(cross(dFdx(vVrWaterMaskWorld),dFdy(vVrWaterMaskWorld)));
              vrWaterMaskInside=vrWaterMaskInside && abs(faceNormal.y)>=uVrWaterNormalMinY &&
                abs(vVrWaterMaskWorld.y+uVrWaterReferenceDelta)<=uVrWaterHeightBand;
            }
            ${RACE_WATER_FRAGMENT}\n#include <clipping_planes_fragment>`
        );
        shader.fragmentShader=RACE_WATER_DECLARATIONS+'\n'+shader.fragmentShader;
        if(opts.projectedWaterReview){
          shader.fragmentShader=shader.fragmentShader.replace('float vrMaskCross(',PROJECTED_WATER_DECLARATIONS+'\nfloat vrMaskCross(');
          shader.fragmentShader=shader.fragmentShader.replace(RACE_WATER_FRAGMENT,PROJECTED_WATER_FRAGMENT);
        }
      };
      material.needsUpdate = true;
    };
    const installWaterMaskOnModel = (root) => root.traverse((o) => {
      if (!o.isMesh) return;
      for (const material of (Array.isArray(o.material) ? o.material : [o.material])) installWaterMask(material);
    });

    // Let the real terrain/sea surface catch the boats' shadows (the sun is placed at its true
    // position in scene.js), so the shadows fall onto the world rather than into thin air.
    tiles.addEventListener('load-model', ({ scene: s }) => {
      worldSeen = true;
      s.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
      installWaterMaskOnModel(s);
    });

    // Anchor the world at the local sea level (geoid undulation, ~+28 m in
    // Stockholm) so the sea surface lands at y=0 and the boats float on it.
    const seaLevelM = opts.seaLevelM ?? 28;
    const lat = centerLat * Math.PI / 180, lon = centerLon * Math.PI / 180;
    tiles.group.matrixAutoUpdate = false;
    tiles.group.matrix.copy(ecefToLocalMatrix(lat, lon, seaLevelM));
    tiles.group.matrixWorldNeedsUpdate = true;
    tiles.group.userData.nativeWaterReference=true;
    scene.add(tiles.group);
    tiles.setCamera(camera);
    tiles.setResolutionFromRenderer(camera, renderer);

    // 3D BUILDINGS: Cesium OSM Buildings (asset 96188, on every ion account) as a second tileset over
    // the bare terrain, anchored identically so the buildings sit on the ground. Skipped if the world
    // is already a photoreal 3D tileset (which has buildings baked in), or if opts.buildings === false.
    let buildings = null;
    let buildingStreamBudget=null;
    if (separateBuildings) {
      try {
        buildings = new TilesRenderer(publicWorld?.buildings);
        buildingDistanceDetail=installDistanceCityDetail(buildings,()=>adaptiveCity?.factor??1);
        parseBudget.add(buildings.parseQueue);
        if(staleWork)staleBuildings=installStaleTileWork(buildings);
        buildingStreamBudget=installTileStreamBudget(buildings,streamLimits);
        buildings.errorTarget = detailTarget * STREAMED_WORLD_BUILDING_ERROR_MULTIPLIER;
        setTileCache(buildings, cacheMiB);   // same enlarged cache for the terrain-mode OSM buildings
        if (publicWorld) {
          const {DRACOLoader} = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/DRACOLoader.js');
          const decoder = new DRACOLoader();
          decoder.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/');
          buildings.registerPlugin(new plugins.GLTFExtensionsPlugin({ dracoLoader: decoder }));
        } else buildings.registerPlugin(new CesiumIonAuthPlugin({ apiToken: CESIUM_ION_TOKEN, assetId: '96188', autoRefreshToken: true }));
        if (TilesFadePlugin) buildings.registerPlugin(new TilesFadePlugin());
        buildings.group.matrixAutoUpdate = false;
        buildings.group.matrix.copy(ecefToLocalMatrix(lat, lon, seaLevelM));
        buildings.group.matrixWorldNeedsUpdate = true;
        scene.add(buildings.group);
        buildings.setCamera(camera);
        buildings.setResolutionFromRenderer(camera, renderer);
        buildings.addEventListener('load-error', (e) => console.warn('[tiles] buildings load-error', e));
        // Recolour the (otherwise bright white) OSM buildings to a muted matte grey so they read as
        // real buildings against the satellite imagery rather than glowing blocks.
        buildings.addEventListener('load-model', ({ scene: s }) => {
          s.traverse((o) => {
            if (o.isMesh && o.material) {
              o.material.color = new THREE.Color(0x8b9099);
              o.material.metalness = 0.0;
              o.material.roughness = 0.92;
              // City-scale OSM building shadows fall across the separate on-water shadow catcher
              // as large low-detail polygons, which read as oil slicks rather than real shadows.
              // Boats, marks and RC vessels still cast their local shadows; only distant scenery is
              // excluded from the broadcast water pass.
              o.castShadow = false;
              o.receiveShadow = true;
              // Colour, metalness and roughness are uniforms on this existing standard material;
              // none changes its shader program. Marking every streamed city material `needsUpdate`
              // forced a wave of pointless program recompiles as a denser view arrived, halting the
              // moving panorama at the same heading on every run.
            }
          });
        });
      } catch (e) {
        console.warn('[tiles] OSM buildings unavailable:', e);
        buildings = null;
      }
    }

    status(`OK — ${publicWorld?.attribution || 'Cesium ion'} (sea @ +${seaLevelM} m${buildings ? ' + 3D buildings' : ''})`);
    console.info('[tiles]', publicWorld?.attribution || 'Cesium ion', 'world initialised at', centerLat.toFixed(4), centerLon.toFixed(4), 'sea', seaLevelM);

    // Car/land mode (opts.groundSnap): the world is anchored at SEA level — right for boats floating on
    // water, but a road sits metres ABOVE sea, so a car would be sunk below the photoreal surface and you
    // see only flat texture, the buildings out of frame above. Once tiles near the centre have streamed
    // in, raycast straight down the centre axis onto the tileset, take the lowest hit (the street, not a
    // roof), and RE-ANCHOR the world so that ground sits at y=0 where the car is. Re-checked periodically
    // so the car keeps sitting on the road as it drives over changing terrain.
    let _grounded = !opts.groundSnap;
    let _lastSnapMs = 0;
    let _anchorM = seaLevelM;             // current anchor ellipsoidal height; accumulates as we re-seat
    const _ray = new THREE.Raycaster();
    _ray.far = 9000;
    const _from = new THREE.Vector3(0, 4500, 0), _down = new THREE.Vector3(0, -1, 0);
    function _snapGround(fx, fz) {
      _from.set(fx || 0, 4500, fz || 0);               // raycast above the car's CURRENT position
      _ray.set(_from, _down);
      const hit = _ray.intersectObject(tiles.group, true)[0];   // NEAREST (topmost) surface under the car
      if (!hit) return;
      const gy = hit.point.y;                          // ground height in the CURRENT frame
      // Only accept a PLAUSIBLE ground height. A downward ray over coarse, low-LOD or curved tiles can
      // hit distant geometry hundreds of m below (the horizon dips with Earth curvature) — those would
      // fling the world out of view. Real land near the anchor sits within roughly [-60, +500] m; reject
      // anything outside that (a later, higher-LOD frame snaps correctly). Skip tiny moves (jitter).
      if (!isFinite(gy) || gy < -60 || gy > 500) return;
      if (_grounded && Math.abs(gy) < 0.5) return;
      _reseat(gy);
      if (!_grounded) console.info('[tiles] car ground-snap: seated world on terrain (+' + (_anchorM - seaLevelM).toFixed(1) + ' m above sea)');
      _grounded = true;
    }

    // Move the world so the surface currently at scene height `dy` lands on y=0.
    function _reseat(dy) {
      _anchorM += dy;
      const m = ecefToLocalMatrix(lat, lon, _anchorM);
      tiles.group.matrix.copy(m); tiles.group.matrixWorldNeedsUpdate = true;
      if (buildings) { buildings.group.matrix.copy(m); buildings.group.matrixWorldNeedsUpdate = true; }
    }

    // Height of the photoreal world under a scene point, or null where nothing is loaded there.
    // Same downward ray as `_snapGround` (nearest hit = topmost surface, with its plausibility clamp
    // against coarse low-LOD tiles hundreds of metres off), but a SEPARATE raycaster so a caller
    // sampling the water can never disturb the car's ground lock.
    const _probe = new THREE.Raycaster();
    _probe.far = 9000;
    const _pFrom = new THREE.Vector3();
    const _sample = (x, z) => {
      _pFrom.set(x, 4500, z);
      _probe.set(_pFrom, _down);
      const hit = _probe.intersectObject(tiles.group, true)[0];
      if (!hit) return null;
      const y = hit.point.y;
      return (isFinite(y) && y >= -60 && y <= 500) ? y : null;
    };
    let covered = false;
    let motionDetail = false;
    let detailRecoveryAt = null;
    let appliedErrorTarget = detailTarget;
    let requestedErrorTarget=detailTarget;
    const applyErrorTarget = (value) => {
      requestedErrorTarget=value;
      value*=adaptiveCity?.factor??1;
      if (Math.abs(value - appliedErrorTarget) < 0.05) return;
      appliedErrorTarget = value;
      tiles.errorTarget = value;
      if (buildings) buildings.errorTarget = value * STREAMED_WORLD_BUILDING_ERROR_MULTIPLIER;
    };

    return {
      // The tileset's scene node. Nothing in the renderer needs it — it is the DIAGNOSTIC surface, so
      // a probe (demo/record/check_sea.mjs) can raycast the real photoreal world from the real camera
      // and say whether the sea sheet is in front of the land or behind it. Read-only by convention.
      group: tiles.group,
      visibleWorld:()=>worldSeen && (tiles.visibleTiles?.size>0 || tiles.group.children.some(child=>child.visible)),
      afterFrame(cpuMs,now){
        if(adaptiveCity){adaptiveCity.sample(cpuMs,now);adaptiveCity.configure(parseBudget,streamBudget,buildingStreamBudget);}
        parseBudget.afterFrame(cpuMs,now);
      },
      streamStats:()=>({cacheLimitMiB:(tiles.lruCache.maxBytesSize+(buildings?.lruCache.maxBytesSize||0))/2**20,distance:distanceDetail.snapshot(),buildingDistance:buildingDistanceDetail?.snapshot()??null,city:streamBudget.snapshot(),stale:staleWork?.snapshot()??null,staleBuildings:staleBuildings?.snapshot()??null,decode:parseBudget.snapshot(),detail:adaptiveCity?.snapshot()??null,errorTarget:appliedErrorTarget,raceWaterVertices:waterMaskUniforms.uVrRaceWaterCount.value}),
      sampleGroundY: _sample,
      // Water-relative floating origin: change two root transforms/uniforms, never mesh topology.
      setWaterLevelOffset(offsetM) {
        const translation=proofWaterWorldTranslation(offsetM);
        if(offsetM===waterLevelOffsetM)return;
        waterLevelOffsetM=offsetM;
        const matrix=ecefToLocalMatrix(lat,lon,seaLevelM);
        matrix.elements[13]+=translation;
        tiles.group.matrix.copy(matrix);tiles.group.matrixWorldNeedsUpdate=true;
        if(buildings){buildings.group.matrix.copy(matrix);buildings.group.matrixWorldNeedsUpdate=true;}
        waterMaskUniforms.uVrWaterMaskCeiling.value=maskCeilingM-offsetM;
        waterMaskUniforms.uVrWaterReferenceDelta.value=offsetM;
      },

      setMotionView(moving) {
        const next = !!moving;
        if (next) {
          motionDetail = true;
          detailRecoveryAt = null;
          applyErrorTarget(motionTarget);
        } else if (motionDetail) {
          motionDetail = false;
          detailRecoveryAt = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        }
      },

      // Hide the imprecise terrain/imagery water under the continuous broadcast sheet. The bounds are
      // scene-local east/up/north metres and cover the sheet, not only a particular race course.
      setNativeVisibilityReference(reference) {
        if(!reference)return;
        waterMaskUniforms.uVrNativeDepth.value=reference.texture;
        waterMaskUniforms.uVrNativeSize.value.set(reference.width,reference.height);
        waterMaskUniforms.uVrNativeNearFar.value.set(reference.near,reference.far);
      },
      setWaterMask(bounds) {
        const racePolygon=raceWaterPolygon(bounds?.raceWaterPolygon);
        waterMaskUniforms.uVrRaceWaterCount.value=racePolygon.length;
        racePolygon.forEach((p,i)=>waterMaskUniforms.uVrRaceWaterPoly.value[i].set(p.x,p.z));
        const competition=opts.projectedWaterReview&&bounds?.competition;
        waterMaskUniforms.uVrCompetitionEnabled.value=competition?1:0;
        if(competition){waterMaskUniforms.uVrCompetitionMask.value=competition.texture;waterMaskUniforms.uVrCompetitionDomain.value.set(...competition.domain);}
        waterMaskUniforms.uVrNativeVisibility.value=opts.projectedWaterReview&&bounds?.visibilityReference?1:0;
        waterMaskUniforms.uVrWaterProjected.value=opts.projectedWaterReview&&bounds?.projectedOwnership?1:0;
        waterMaskUniforms.uVrWaterSurfaceAware.value=bounds?.surfaceAware ? 1 : 0;
        waterMaskUniforms.uVrWaterHeightBand.value=bounds?.surfaceHeightBandM ?? 4;
        waterMaskUniforms.uVrWaterNormalMinY.value=bounds?.surfaceNormalMinY ?? .93;
        waterMaskUniforms.uVrWaterMaskRasterEnabled.value=bounds?.rasterMask ? 1 : 0;
        if(bounds?.rasterMask)waterMaskUniforms.uVrWaterMaskRaster.value=bounds.rasterMask;
        if (!bounds || ![bounds.minX, bounds.maxX, bounds.minZ, bounds.maxZ].every(Number.isFinite)
            || bounds.maxX <= bounds.minX || bounds.maxZ <= bounds.minZ) {
          waterMaskUniforms.uVrWaterMaskEnabled.value = 0;
          waterMaskUniforms.uVrWaterMaskPolyCount.value = 0;
          return;
        }
        waterMaskUniforms.uVrWaterMaskBounds.value.set(bounds.minX, bounds.maxX, bounds.minZ, bounds.maxZ);
        const polygon = Array.isArray(bounds.polygon) && bounds.polygon.length >= 3 && bounds.polygon.length <= 8
          ? bounds.polygon : null;
        waterMaskUniforms.uVrWaterMaskPolyCount.value = polygon ? polygon.length : 0;
        if (polygon) polygon.forEach((p, i) => waterMaskUniforms.uVrWaterMaskPoly.value[i].set(p.x, p.z));
        maskCeilingM = Number.isFinite(bounds.ceilingY) ? bounds.ceilingY : 8.0;
        waterMaskUniforms.uVrWaterMaskCeiling.value = maskCeilingM-waterLevelOffsetM;
        waterMaskUniforms.uVrWaterMaskEnabled.value = 1;
        installWaterMaskOnModel(tiles.group);
      },

      setOpeningCovered(value) { covered = renderBudget.mobile && value; },
      update(focusX = 0, focusZ = 0) {
        if (covered) return;
        if(adaptiveCity){
          adaptiveCity.observeCamera(camera.position,camera.quaternion,camera.fov,performance.now());
          applyErrorTarget(requestedErrorTarget);
        }
        if (detailRecoveryAt != null) {
          const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
          const p = Math.max(0, Math.min(1, (now - detailRecoveryAt) / STREAMED_WORLD_DETAIL_RECOVERY_MS));
          applyErrorTarget(motionTarget
            + (detailTarget - motionTarget) * p);
          if (p >= 1) detailRecoveryAt = null;
        }
        tiles.setResolutionFromRenderer(camera, renderer);
        tiles.setCamera(camera);
        tiles.group.updateMatrixWorld();
        streamBudget.beginFrame();
        tiles.update();
        if (buildings) {
          buildings.setResolutionFromRenderer(camera, renderer);
          buildings.setCamera(camera);
          buildings.group.updateMatrixWorld();
          buildingStreamBudget?.beginFrame();
          buildings.update();
        }
        // ground-snap for car mode: lock on once tiles load, then re-snap ~every 3 s as it drives over
        // changing terrain, raycasting above the car's current (camera-target) position.
        if (opts.groundSnap) {
          const t = (typeof performance !== 'undefined' ? performance.now() : 0);
          if (!_grounded || t - _lastSnapMs > 3000) { _lastSnapMs = t; _snapGround(focusX, focusZ); }
        }
      },
      // True once the photoreal tiles (and buildings) for the current view have fully streamed in —
      // `loadProgress` is the 3d-tiles-renderer's 0..1 completion for the active camera. The recorder
      // warms up until this is true so the video opens on the full landscape, not the blue placeholder.
      ready() {
        // A rejected root request can leave an empty loader at loadProgress=1.
        // At least one real world model must exist before capture can accept that value.
        if (!worldSeen) return false;
        if(parseBudget.pending||streamBudget.pending||buildingStreamBudget?.pending)return false;
        const p = (t) => (t && typeof t.loadProgress === 'number') ? t.loadProgress : 1;
        return Math.min(p(tiles), p(buildings)) >= 1;
      },
    };
  } catch (e) {
    console.error('[tiles] failed to initialise Cesium ion world — falling back to stylized water:', e);
    status('FAILED: ' + (e?.message || e));
    return null;
  }
}
