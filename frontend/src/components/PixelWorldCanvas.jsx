import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const PIXEL_DOWNSCALE = 4;

/**
 * @purpose Builds a voxel box mesh with flat unlit or Lambert shading for crisp low-res pixel edges.
 * @inputs_outputs Takes `(w, h, d, colorHex, x, y, z, unlit)`; returns positioned `THREE.Mesh`.
 * @why_built_this_way Using axis-aligned voxel boxes rendered at 1/4 resolution without antialiasing produces authentic 16-bit pixel art silhouettes.
 * @failure_modes Always returns a valid `THREE.Mesh` with disposable geometry and material.
 */
function makeVoxel(w, h, d, colorHex, x, y, z, unlit = false) {
  const geom = new THREE.BoxGeometry(w, h, d);
  const mat = unlit
    ? new THREE.MeshBasicMaterial({ color: colorHex })
    : new THREE.MeshLambertMaterial({ color: colorHex, flatShading: true });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

/**
 * @purpose Builds the ORBIT CLIMB stage: a solar-gold launchpad on deep cosmic navy with a bobbing pixel rocket, gantry beacons, a ringed planet and twinkling stars.
 * @inputs_outputs Takes `scene` (`THREE.Scene`); returns `{ update(elapsedSec) }` animation callback.
 * @why_built_this_way The launchpad reads as "thrust" — gold primary on navy surfaces — so the backdrop matches the Solar Gold accent used by the HUD.
 * @failure_modes Uses deterministic voxel math only, so the scene never waits on network assets.
 */
function buildOrbitStage(scene) {
  scene.background = new THREE.Color(0x0e1324);
  scene.fog = new THREE.Fog(0x161b2c, 18, 46);

  const ambient = new THREE.AmbientLight(0xdde1fa, 0.85);
  const sun = new THREE.DirectionalLight(0xffd88a, 1.25);
  sun.position.set(9, 16, 9);
  scene.add(ambient, sun);

  // Stepped launch-deck slabs (surface-container-low -> highest)
  scene.add(makeVoxel(48, 3, 26, 0x080d1e, 0, -7.2, -6));
  scene.add(makeVoxel(44, 2.2, 18, 0x161b2c, 0, -5.4, -4));
  scene.add(makeVoxel(38, 1.4, 12, 0x1a1f30, 0, -4.1, -2));

  // Solar-gold launch ring with a dark blast well
  scene.add(makeVoxel(12, 0.7, 12, 0x24293b, 0, -3.4, -1));
  scene.add(makeVoxel(10, 0.5, 10, 0xf5b700, 0, -3.05, -1));
  scene.add(makeVoxel(6.4, 0.4, 6.4, 0x080d1e, 0, -2.85, -1));
  scene.add(makeVoxel(5.2, 0.3, 5.2, 0x00cbe6, 0, -2.7, -1));

  // Pixel rocket
  const rocket = new THREE.Group();
  rocket.add(makeVoxel(1.7, 4.4, 1.7, 0xdde1fa, 0, 0.4, 0));
  rocket.add(makeVoxel(0.6, 4.4, 1.75, 0xeff0ff, -0.35, 0.4, 0));
  rocket.add(makeVoxel(1.7, 1.2, 1.7, 0xffd88a, 0, 3.0, 0));
  rocket.add(makeVoxel(0.9, 0.7, 0.9, 0xf5b700, 0, 3.9, 0));
  rocket.add(makeVoxel(1.75, 0.36, 1.75, 0x795900, 0, 1.95, 0));
  rocket.add(makeVoxel(1.0, 1.0, 1.75, 0x00515d, 0, 1.35, 0));
  rocket.add(makeVoxel(0.55, 0.55, 1.8, 0x5de6ff, 0, 1.35, 0, true));
  rocket.add(makeVoxel(0.45, 1.7, 1.5, 0xffaab2, 1.05, -0.7, 0));
  rocket.add(makeVoxel(0.45, 1.7, 1.5, 0xffaab2, -1.05, -0.7, 0));
  rocket.add(makeVoxel(0.35, 0.9, 1.1, 0xa93349, 1.28, -1.2, 0));
  rocket.add(makeVoxel(0.35, 0.9, 1.1, 0xa93349, -1.28, -1.2, 0));
  rocket.add(makeVoxel(1.3, 0.5, 1.3, 0x2f3447, 0, -1.95, 0));

  // Animated thruster plume
  const flame = new THREE.Group();
  flame.add(makeVoxel(1.0, 1.0, 1.0, 0xf5b700, 0, -2.5, 0, true));
  flame.add(makeVoxel(0.55, 1.3, 0.55, 0xffd88a, 0, -3.2, 0, true));
  flame.add(makeVoxel(0.35, 0.7, 0.35, 0x5de6ff, 0, -4.1, 0, true));
  rocket.add(flame);
  rocket.position.set(0, 0.6, 0);
  scene.add(rocket);

  // Gantry towers with cyan beacon voxels
  const beacons = [];
  [-6.5, 6.5].forEach((gx, towerIndex) => {
    scene.add(makeVoxel(0.8, 9, 0.8, 0x24293b, gx, -0.2, -4.5));
    scene.add(makeVoxel(2.6, 0.5, 0.6, 0x2f3447, gx, 4.2, -4.5));
    for (let b = 0; b < 3; b += 1) {
      const beacon = makeVoxel(0.45, 0.45, 0.45, b === towerIndex ? 0x5de6ff : 0xffd88a, gx + (b - 1) * 0.7, 4.2, -4.2, true);
      scene.add(beacon);
      beacons.push({ mesh: beacon, phase: b * 0.9 + towerIndex });
    }
  });

  // Ringed pixel planet on the horizon
  const planet = new THREE.Group();
  [
    [7.0, 1.2, 0],
    [9.6, 1.6, 0.9],
    [10.8, 1.8, 1.6],
    [9.6, 1.6, 0.9],
    [7.0, 1.2, 0],
  ].forEach(([pw, ph, py], i) => {
    const isBand = i === 2;
    planet.add(makeVoxel(pw, ph, 1, isBand ? 0x2f3447 : 0x1a1f30, 0, py, 0, true));
  });
  planet.add(makeVoxel(13.4, 0.45, 1.4, 0x00cbe6, 0, 1.9, 0, true));
  planet.position.set(-11.5, 6.4, -20);
  scene.add(planet);

  // Twinkling pixel stars
  const stars = [];
  for (let i = 0; i < 26; i += 1) {
    const paletteCycle = [0xffd88a, 0x5de6ff, 0xdde1fa, 0xffaab2];
    const star = makeVoxel(
      0.26,
      0.26,
      0.26,
      paletteCycle[i % paletteCycle.length],
      ((i * 7) % 30) - 15,
      1.5 + ((i * 11) % 13),
      -8 - (i % 5) * 3.4,
      true,
    );
    scene.add(star);
    stars.push({ mesh: star, baseScale: 0.7 + (i % 3) * 0.25, phase: i * 0.53 });
  }

  return {
    update(elapsedSec) {
      rocket.position.y = 0.6 + Math.sin(elapsedSec * 1.6) * 0.22;
      flame.scale.y = 0.82 + Math.abs(Math.sin(elapsedSec * 6.2)) * 0.5;
      beacons.forEach((b) => {
        b.mesh.scale.setScalar(0.75 + Math.abs(Math.sin(elapsedSec * 2.2 + b.phase)) * 0.55);
      });
      stars.forEach((s) => {
        const twinkle = 0.35 + Math.abs(Math.sin(elapsedSec * 1.9 + s.phase)) * 0.9;
        s.mesh.scale.setScalar(s.baseScale * twinkle);
      });
    },
  };
}

/**
 * @purpose Builds the NEBULA WARP stage: a cyan telemetry grid receding into a pulsing warp gate, with nebula slabs, a coral comet and streaking star trails.
 * @inputs_outputs Takes `scene` (`THREE.Scene`); returns `{ update(elapsedSec) }` animation callback.
 * @why_built_this_way Cyan telemetry is the design system's second accent, so this stage reframes the same HUD as deep-space instrumentation rather than a bright sky.
 * @failure_modes Pure procedural voxel meshes; zero external image downloads and clean disposal on stage change.
 */
function buildNebulaStage(scene) {
  scene.background = new THREE.Color(0x080d1e);
  scene.fog = new THREE.Fog(0x0e1324, 15, 40);

  const ambient = new THREE.AmbientLight(0x9fb2ff, 0.75);
  const keyLight = new THREE.DirectionalLight(0x5de6ff, 1.05);
  keyLight.position.set(-8, 13, 9);
  scene.add(ambient, keyLight);

  // Nebula slabs drifting behind the grid (surface tints only, no bright fills)
  const nebula = [
    makeVoxel(34, 9, 0.6, 0x1a1f30, -9, 6.5, -22, true),
    makeVoxel(26, 7, 0.6, 0x241a2c, 8, 4.2, -24, true),
    makeVoxel(22, 5, 0.6, 0x102a33, 2, 8.4, -20, true),
  ];
  nebula.forEach((n) => scene.add(n));

  // Cyan telemetry grid floor
  const grid = [];
  for (let r = 0; r < 12; r += 1) {
    const z = -1 - r * 2.4;
    const rail = makeVoxel(52, 0.16, 0.16, r % 3 === 0 ? 0x00cbe6 : 0x00515d, 0, -5.2 - r * 0.06, z, true);
    scene.add(rail);
    grid.push({ mesh: rail, baseOpacityPhase: r * 0.4 });
  }
  for (let c = -6; c <= 6; c += 1) {
    scene.add(makeVoxel(0.14, 0.14, 30, 0x00515d, c * 4, -5.3, -14, true));
  }

  // Pulsing warp gate ahead of the player
  const gate = new THREE.Group();
  for (let i = 0; i < 28; i += 1) {
    const angle = (i / 28) * Math.PI * 2;
    const color = i % 4 === 0 ? 0xffaab2 : i % 2 === 0 ? 0x5de6ff : 0xffd88a;
    gate.add(makeVoxel(0.7, 0.7, 0.7, color, Math.cos(angle) * 7, 1.2 + Math.sin(angle) * 7, 0, true));
  }
  gate.position.set(0, 0.4, -14);
  scene.add(gate);

  // Coral comet with a gold pixel tail
  const comet = new THREE.Group();
  comet.add(makeVoxel(1.1, 1.1, 1.1, 0xffaab2, 0, 0, 0, true));
  comet.add(makeVoxel(2.4, 0.5, 0.5, 0xf5b700, -1.9, 0, 0, true));
  comet.add(makeVoxel(1.6, 0.35, 0.35, 0xffd88a, -3.4, 0, 0, true));
  comet.position.set(9.5, 8.2, -16);
  scene.add(comet);

  // Drifting asteroid voxels
  const rocks = [];
  for (let i = 0; i < 9; i += 1) {
    const rock = makeVoxel(
      0.6 + (i % 3) * 0.25,
      0.5 + (i % 2) * 0.3,
      0.6,
      i % 2 === 0 ? 0x2f3447 : 0x24293b,
      ((i * 9) % 24) - 12,
      -2.5 + ((i * 5) % 9),
      -6 - (i % 4) * 3.2,
    );
    scene.add(rock);
    rocks.push({ mesh: rock, baseY: rock.position.y, phase: i * 0.7 });
  }

  // Warp streaks looping toward the camera
  const streaks = [];
  for (let i = 0; i < 30; i += 1) {
    const color = i % 5 === 0 ? 0xffd88a : i % 3 === 0 ? 0xffaab2 : 0x5de6ff;
    const streak = makeVoxel(0.16, 0.16, 1.6 + (i % 4) * 0.5, color, ((i * 13) % 30) - 15, -3 + ((i * 7) % 12), 0, true);
    scene.add(streak);
    streaks.push({ mesh: streak, baseX: streak.position.x, baseY: streak.position.y, phase: i * 1.7 });
  }

  return {
    update(elapsedSec) {
      gate.scale.setScalar(0.94 + Math.sin(elapsedSec * 1.5) * 0.06);
      gate.rotation.z = elapsedSec * 0.12;
      comet.position.x = 9.5 - ((elapsedSec * 1.1) % 26);
      comet.position.y = 8.2 + Math.sin(elapsedSec * 1.3) * 0.4;
      nebula.forEach((n, i) => {
        n.position.x = (i === 0 ? -9 : i === 1 ? 8 : 2) + Math.sin(elapsedSec * 0.16 + i) * 1.6;
      });
      rocks.forEach((r) => {
        r.mesh.position.y = r.baseY + Math.sin(elapsedSec * 1.1 + r.phase) * 0.3;
        r.mesh.rotation.z = Math.sin(elapsedSec * 0.7 + r.phase) * 0.18;
      });
      streaks.forEach((s) => {
        const travel = (elapsedSec * 9 + s.phase) % 34;
        s.mesh.position.z = -30 + travel;
        s.mesh.scale.setScalar(0.4 + travel / 34);
        s.mesh.position.x = s.baseX + Math.sin(elapsedSec * 0.5 + s.phase) * 0.4;
        s.mesh.position.y = s.baseY + Math.cos(elapsedSec * 0.4 + s.phase) * 0.3;
      });
    },
  };
}

/**
 * @purpose Renders a full-bleed low-resolution Three.js 3D voxel world upscaled with `image-rendering: pixelated`.
 * @inputs_outputs Expects `{ stage ('orbit' | 'nebula'), animationPaused (boolean) }`; renders fixed background `<canvas>` with CSS fallback.
 * @why_built_this_way Rendering Three.js at `1 / PIXEL_DOWNSCALE` resolution with `antialias: false` turns lightweight 3D voxel scenes into authentic crisp pixel art without shipping megabytes of sprite sheets.
 * @failure_modes Catches missing WebGL support cleanly (`webglFailed`), pauses motion when Epilepsy Safe Mode (`animationPaused`) is active, and disposes GPU resources on unmount.
 */
export function PixelWorldCanvas({ stage = 'orbit', animationPaused = false }) {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(1);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.5, 60);
    camera.position.set(0, 1.4, 11.5);
    camera.lookAt(0, 0.2, -4);

    const stageController = stage === 'nebula' ? buildNebulaStage(scene) : buildOrbitStage(scene);

    /**
     * @purpose Resizes the internal pixel buffer to `viewport / PIXEL_DOWNSCALE` while stretching CSS to 100%.
     * @inputs_outputs Takes no inputs; updates camera aspect and renderer pixel buffer size.
     * @why_built_this_way Keeping the internal WebGL framebuffer small (~340x200) is what creates crisp, chunky pixel art edges on high-DPI laptop and phone screens.
     * @failure_modes Clamps width and height to at least `80px` so minimized windows never divide by zero.
     */
    function syncPixelSize() {
      const w = Math.max(80, Math.floor(window.innerWidth / PIXEL_DOWNSCALE));
      const h = Math.max(80, Math.floor(window.innerHeight / PIXEL_DOWNSCALE));
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    syncPixelSize();
    renderer.domElement.className = 'pixel-webgl-canvas';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const clock = new THREE.Clock();
    let frameId = null;

    /**
     * @purpose Advances one animation frame or renders a single static frame when Safe Mode pauses motion.
     * @inputs_outputs Takes no inputs; renders `scene` through `camera`.
     * @why_built_this_way Respecting `animationPaused` ensures photosensitive players get the full pixel-art scenery with zero background motion.
     * @failure_modes Cancels `requestAnimationFrame` cleanly on unmount.
     */
    function animate() {
      const elapsed = clock.getElapsedTime();
      stageController.update(animationPaused ? 0 : elapsed);
      renderer.render(scene, camera);
      if (!animationPaused) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    animate();
    window.addEventListener('resize', syncPixelSize);

    return () => {
      window.removeEventListener('resize', syncPixelSize);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      scene.traverse((obj) => {
        if (obj.geometry) {
          obj.geometry.dispose();
        }
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [stage, animationPaused]);

  return (
    <div
      ref={mountRef}
      className={`pixel-world-backdrop stage-${stage} ${webglFailed ? 'webgl-fallback' : ''}`}
      aria-hidden="true"
    />
  );
}
