import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import CoinCell from './CoinCell.jsx';

// 4×4 valid 2D even-parity showcase matrix
const SHOWCASE_GRID = [
  [1, 0, 1, 0],
  [0, 1, 1, 0],
  [1, 1, 0, 0],
  [0, 0, 0, 0],
];

/**
 * Genuine WebGL Three.js 3D Physical Parity Instrument:
 *  - Thick translucent beveled glass plinth
 *  - 16 physically-based ceramic coins (obsidian black & pearl white)
 *    with metallic rims and specular clearcoat
 *  - Champagne-gold highlighted target coin illustrating single-bit parity
 *  - Interactive pointer tilt + subtle ambient particles
 * Automatically falls back to a crisp 3D CSS glass stage if WebGL is unavailable.
 */
export default function Hero3DCanvas() {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 3.6, 5.4);
    camera.lookAt(0, 0, 0);

    // ── Studio Volumetric Lighting ──
    const ambient = new THREE.AmbientLight(0xd9e8d7, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf6fff0, 2.2);
    keyLight.position.set(3.5, 6.5, 4.5);
    scene.add(keyLight);

    const limeRim = new THREE.PointLight(0xd8ff72, 8.5, 16, 1.6);
    limeRim.position.set(-3.2, 2.4, -2.5);
    scene.add(limeRim);

    const goldAccent = new THREE.PointLight(0xd9bd83, 4.5, 14, 1.6);
    goldAccent.position.set(3.2, 1.8, 2.6);
    scene.add(goldAccent);

    // ── Root Assembly for Smooth Spatial Rotation ──
    const rig = new THREE.Group();
    rig.rotation.x = 0.22;
    rig.rotation.y = -0.32;
    scene.add(rig);

    // ── Thick Translucent Physical Glass Slab ──
    const slabGeo = new THREE.BoxGeometry(3.85, 0.24, 3.85);
    const slabMat = new THREE.MeshPhysicalMaterial({
      color: 0x162619,
      metalness: 0.08,
      roughness: 0.14,
      transparent: true,
      opacity: 0.72,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
    });
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.position.y = -0.14;
    rig.add(slab);

    // Polished bevel wireframe rim around the glass slab
    const edgesGeo = new THREE.EdgesGeometry(slabGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xd8ff72,
      transparent: true,
      opacity: 0.34,
    });
    const slabEdges = new THREE.LineSegments(edgesGeo, edgesMat);
    slab.add(slabEdges);

    // Subtle engraved grid tracks on top of glass surface
    const trackMat = new THREE.MeshBasicMaterial({
      color: 0x8fbf65,
      transparent: true,
      opacity: 0.14,
    });
    for (let i = -1.5; i <= 1.5; i += 1) {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.008, 0.014), trackMat);
      hBar.position.set(0, -0.015, i * 0.85);
      rig.add(hBar);

      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.008, 3.2), trackMat);
      vBar.position.set(i * 0.85, -0.015, 0);
      rig.add(vBar);
    }

    // ── Shared Coin Materials & Geometries ──
    const coinBodyGeo = new THREE.CylinderGeometry(0.32, 0.33, 0.1, 40);
    const coinBevelGeo = new THREE.TorusGeometry(0.32, 0.022, 16, 40);

    const blackCeramicMat = new THREE.MeshPhysicalMaterial({
      color: 0x111713,
      metalness: 0.18,
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });

    const whiteCeramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f4ec,
      metalness: 0.08,
      roughness: 0.22,
      clearcoat: 0.88,
      clearcoatRoughness: 0.12,
    });

    const gunmetalRimMat = new THREE.MeshStandardMaterial({
      color: 0x708273,
      metalness: 0.85,
      roughness: 0.26,
    });

    const goldRimMat = new THREE.MeshStandardMaterial({
      color: 0xd9bd83,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x453512,
      emissiveIntensity: 0.35,
    });

    const limeHighlightMat = new THREE.MeshBasicMaterial({
      color: 0xd8ff72,
      transparent: true,
      opacity: 0.72,
    });

    const coins = [];
    const spacing = 0.85;
    const offset = ((SHOWCASE_GRID.length - 1) * spacing) / 2;

    SHOWCASE_GRID.forEach((row, r) => {
      row.forEach((val, c) => {
        const coinGroup = new THREE.Group();
        const isTarget = r === 1 && c === 2;

        const body = new THREE.Mesh(
          coinBodyGeo,
          val === 1 ? blackCeramicMat : whiteCeramicMat
        );
        coinGroup.add(body);

        const rim = new THREE.Mesh(
          coinBevelGeo,
          isTarget ? goldRimMat : gunmetalRimMat
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.042;
        coinGroup.add(rim);

        if (isTarget) {
          const halo = new THREE.Mesh(
            new THREE.RingGeometry(0.36, 0.4, 40),
            limeHighlightMat
          );
          halo.rotation.x = -Math.PI / 2;
          halo.position.y = -0.04;
          coinGroup.add(halo);
        }

        coinGroup.position.set(
          c * spacing - offset,
          isTarget ? 0.16 : 0.06,
          r * spacing - offset
        );
        coinGroup.userData = {
          baseY: isTarget ? 0.16 : 0.06,
          phase: r * 0.7 + c * 0.55,
          isTarget,
        };

        rig.add(coinGroup);
        coins.push(coinGroup);
      });
    });

    // ── Floating 3D Mathematical Particles ──
    const particleCount = 32;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 1] = (Math.random() - 0.3) * 3.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd8ff72,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Pointer Tracking & Resize ──
    let targetRotX = 0.22;
    let targetRotY = -0.32;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotY = -0.32 + nx * 0.22;
      targetRotX = 0.22 + ny * 0.14;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = null;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        rig.rotation.x += (targetRotX - rig.rotation.x) * 0.06;
        rig.rotation.y += (targetRotY + Math.sin(elapsed * 0.35) * 0.08 - rig.rotation.y) * 0.06;
        rig.position.y = Math.sin(elapsed * 1.1) * 0.05;

        coins.forEach((coin) => {
          const { baseY, phase, isTarget } = coin.userData;
          coin.position.y =
            baseY + Math.sin(elapsed * 1.6 + phase) * (isTarget ? 0.045 : 0.015);
          if (isTarget) {
            coin.rotation.y = elapsed * 0.4;
          }
        });

        particles.rotation.y = elapsed * 0.04;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      slabGeo.dispose();
      slabMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      trackMat.dispose();
      coinBodyGeo.dispose();
      coinBevelGeo.dispose();
      blackCeramicMat.dispose();
      whiteCeramicMat.dispose();
      gunmetalRimMat.dispose();
      goldRimMat.dispose();
      limeHighlightMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className="glass-card"
        style={{
          padding: '1.5rem',
          display: 'inline-flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        {SHOWCASE_GRID.map((row, r) => (
          <div key={r} style={{ display: 'flex', gap: '0.75rem' }}>
            {row.map((val, c) => (
              <CoinCell
                key={`${r}-${c}`}
                value={val}
                size={48}
                highlighted={r === 1 && c === 2}
                highlightType={r === 1 && c === 2 ? 'actual' : ''}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '380px',
        maxWidth: '480px',
        position: 'relative',
      }}
      aria-label="Interactive 3D glass parity coin grid"
    />
  );
}
