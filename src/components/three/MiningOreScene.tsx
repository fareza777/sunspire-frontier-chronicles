import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface MiningOreSceneProps {
  rockColors: [string, string, string];
  strikeNonce: number;
  lastStrikeWasBreak: boolean;
  isMining: boolean;
}

export const MiningOreScene: React.FC<MiningOreSceneProps> = ({
  rockColors,
  strikeNonce,
  lastStrikeWasBreak,
  isMining
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const strikeRef = useRef<{ pulse: number; breakBurst: boolean }>({ pulse: 0, breakBurst: false });
  const miningRef = useRef(isMining);
  miningRef.current = isMining;

  useEffect(() => {
    if (strikeNonce > 0) {
      strikeRef.current = { pulse: 1, breakBurst: lastStrikeWasBreak };
    }
  }, [strikeNonce, lastStrikeWasBreak]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 5.4);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight('#fff4e0', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff2d6', 2.2);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(rockColors[2], 1.8);
    rimLight.position.set(-4, 1.5, -2.5);
    scene.add(rimLight);

    const glowLight = new THREE.PointLight(rockColors[1], 2.2, 8);
    glowLight.position.set(0.4, 0.8, 2.2);
    scene.add(glowLight);

    // Sculpted Ore Cluster Group
    const cluster = new THREE.Group();
    scene.add(cluster);

    const baseMat = new THREE.MeshStandardMaterial({
      color: rockColors[0],
      roughness: 0.78,
      metalness: 0.12,
      flatShading: true
    });

    const crystalMat = new THREE.MeshStandardMaterial({
      color: rockColors[1],
      emissive: rockColors[1],
      emissiveIntensity: 0.22,
      roughness: 0.24,
      metalness: 0.65,
      flatShading: true
    });

    const highlightMat = new THREE.MeshStandardMaterial({
      color: rockColors[2],
      emissive: rockColors[2],
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.8,
      flatShading: true
    });

    // Main faceted boulder base
    const baseGeo = new THREE.DodecahedronGeometry(1.18, 0);
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.scale.set(1.18, 0.88, 1.05);
    baseMesh.position.y = -0.35;
    cluster.add(baseMesh);

    const subRockGeo = new THREE.DodecahedronGeometry(0.68, 0);
    const subRock1 = new THREE.Mesh(subRockGeo, baseMat);
    subRock1.position.set(-0.75, -0.5, 0.38);
    subRock1.rotation.set(0.5, 0.8, 0.2);
    cluster.add(subRock1);

    const subRock2 = new THREE.Mesh(subRockGeo, baseMat);
    subRock2.position.set(0.72, -0.45, -0.25);
    subRock2.scale.set(0.9, 0.8, 0.9);
    cluster.add(subRock2);

    // Protruding faceted ore crystals (5 distinct crystal spires)
    const crystalSpecs = [
      { pos: [0.05, 0.55, 0.1], rot: [0.12, 0.4, -0.08], scale: [0.46, 1.05, 0.46], mat: crystalMat },
      { pos: [-0.62, 0.32, 0.3], rot: [0.25, 0.9, 0.48], scale: [0.36, 0.78, 0.36], mat: highlightMat },
      { pos: [0.68, 0.28, 0.22], rot: [-0.15, -0.5, -0.52], scale: [0.38, 0.82, 0.38], mat: crystalMat },
      { pos: [0.22, 0.18, 0.72], rot: [0.58, 0.2, -0.2], scale: [0.28, 0.62, 0.28], mat: highlightMat },
      { pos: [-0.25, 0.42, -0.52], rot: [-0.45, 0.6, 0.22], scale: [0.32, 0.7, 0.32], mat: crystalMat }
    ];

    const crystalGeo = new THREE.OctahedronGeometry(0.65, 0);
    for (const s of crystalSpecs) {
      const m = new THREE.Mesh(crystalGeo, s.mat);
      m.position.set(s.pos[0], s.pos[1], s.pos[2]);
      m.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
      m.scale.set(s.scale[0], s.scale[1], s.scale[2]);
      cluster.add(m);
    }

    // Floating ore chip particles
    const chipCount = 26;
    const chips: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const chipGeo = new THREE.TetrahedronGeometry(0.11, 0);
    for (let i = 0; i < chipCount; i++) {
      const mesh = new THREE.Mesh(chipGeo, i % 2 === 0 ? highlightMat : crystalMat);
      mesh.visible = false;
      scene.add(mesh);
      chips.push({ mesh, vel: new THREE.Vector3(), life: 0 });
    }

    const spawnChips = (big: boolean) => {
      const count = big ? chipCount : 10;
      for (let i = 0; i < count; i++) {
        const c = chips[i];
        c.mesh.visible = true;
        c.mesh.position.set((Math.random() - 0.5) * 0.7, (Math.random() - 0.2) * 0.6, (Math.random() - 0.5) * 0.7);
        const speed = big ? 2.8 + Math.random() * 2.4 : 1.5 + Math.random() * 1.4;
        c.vel.set((Math.random() - 0.5) * speed * 1.6, 1.4 + Math.random() * speed, (Math.random() - 0.5) * speed);
        c.life = big ? 0.95 : 0.55;
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Idle float & subtle spin
      cluster.rotation.y += dt * (miningRef.current ? 0.58 : 0.28);
      cluster.position.y = Math.sin(elapsed * 2.0) * 0.1;

      // Strike recoil tween
      if (strikeRef.current.pulse > 0) {
        if (strikeRef.current.pulse === 1) {
          spawnChips(strikeRef.current.breakBurst);
        }
        const p = strikeRef.current.pulse;
        const squash = 1 - Math.sin(p * Math.PI) * (strikeRef.current.breakBurst ? 0.24 : 0.12);
        const stretch = 1 + Math.sin(p * Math.PI) * (strikeRef.current.breakBurst ? 0.16 : 0.08);
        cluster.scale.set(stretch, squash, stretch);
        cluster.rotation.z = Math.sin(p * Math.PI * 3) * (strikeRef.current.breakBurst ? 0.14 : 0.07);
        glowLight.intensity = 2.2 + p * (strikeRef.current.breakBurst ? 4.5 : 2.2);
        crystalMat.emissiveIntensity = 0.22 + p * 0.6;
        strikeRef.current.pulse = Math.max(0, p - dt * 3.6);
      } else {
        cluster.scale.set(1, 1, 1);
        cluster.rotation.z *= 0.85;
        glowLight.intensity = 2.0 + Math.sin(elapsed * 3) * 0.35;
        crystalMat.emissiveIntensity = 0.22;
      }

      // Update particles
      for (const c of chips) {
        if (c.life > 0) {
          c.life -= dt;
          c.vel.y -= 6.5 * dt;
          c.mesh.position.addScaledVector(c.vel, dt);
          c.mesh.rotation.x += dt * 7;
          c.mesh.rotation.y += dt * 5;
          const sc = Math.max(0.01, c.life * 1.2);
          c.mesh.scale.setScalar(sc);
          if (c.life <= 0) c.mesh.visible = false;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      baseGeo.dispose();
      subRockGeo.dispose();
      crystalGeo.dispose();
      chipGeo.dispose();
      baseMat.dispose();
      crystalMat.dispose();
      highlightMat.dispose();
      renderer.dispose();
    };
  }, [rockColors[0], rockColors[1], rockColors[2]]);

  return <div ref={hostRef} className="three-stage-canvas" aria-label="3D Ore Vein Cluster" />;
};
