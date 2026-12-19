import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EnemyDef } from '../../types/game';

interface CombatArena3DProps {
  enemy: EnemyDef;
  hitNonce: number;
  lastHitCrit: boolean;
  isFighting: boolean;
}

// 100% Faceless Stylized 3D Constructs & Full-Visor Armored Guardians (Zero eyes, zero living faces)
export const CombatArena3D: React.FC<CombatArena3DProps> = ({
  enemy,
  hitNonce,
  lastHitCrit,
  isFighting
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const hitPulseRef = useRef<{ v: number; crit: boolean }>({ v: 0, crit: false });
  const fightingRef = useRef(isFighting);
  fightingRef.current = isFighting;

  useEffect(() => {
    if (hitNonce > 0) {
      hitPulseRef.current = { v: 1, crit: lastHitCrit };
    }
  }, [hitNonce, lastHitCrit]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.65, 5.8);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#fff4e0', 0.85));
    const key = new THREE.DirectionalLight('#ffefd1', 2.2);
    key.position.set(3, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(enemy.colors[2], 1.7);
    rim.position.set(-4, 2, -2);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const primaryMat = new THREE.MeshStandardMaterial({
      color: enemy.colors[0],
      roughness: 0.42,
      metalness: 0.55,
      flatShading: true
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: enemy.colors[1],
      roughness: 0.65,
      metalness: 0.35,
      flatShading: true
    });
    const energyMat = new THREE.MeshStandardMaterial({
      color: enemy.colors[2],
      emissive: enemy.colors[2],
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.7,
      flatShading: true
    });

    const disposables: THREE.BufferGeometry[] = [];
    const track = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };

    // Ground shadow ring
    const ringGeo = track(new THREE.RingGeometry(0.95, 1.28, 32));
    const ringMesh = new THREE.Mesh(ringGeo, energyMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = -1.35;
    root.add(ringMesh);

    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const floatingParts: THREE.Mesh[] = [];

    if (enemy.archetype === 'scarab') {
      // Geometric Brass Automaton Drone (clockwork segmented carapace + hovering wings)
      const shell = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.95, 0)), primaryMat);
      shell.scale.set(1.15, 0.65, 1.35);
      bodyGroup.add(shell);

      const core = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 8)), energyMat);
      core.position.set(0, 0.48, 0);
      bodyGroup.add(core);

      const pincerGeo = track(new THREE.ConeGeometry(0.18, 0.85, 5));
      for (const side of [-1, 1]) {
        const p = new THREE.Mesh(pincerGeo, darkMat);
        p.position.set(side * 0.62, -0.1, 0.98);
        p.rotation.x = Math.PI / 2.2;
        p.rotation.z = side * 0.32;
        bodyGroup.add(p);

        const wing = new THREE.Mesh(track(new THREE.BoxGeometry(0.95, 0.08, 0.45)), energyMat);
        wing.position.set(side * 1.15, 0.25, -0.1);
        wing.rotation.z = side * 0.25;
        bodyGroup.add(wing);
        floatingParts.push(wing);
      }
    } else if (enemy.archetype === 'golem' || enemy.archetype === 'sentinel') {
      // Sculpted Monolith / Sandstone Sentinel (floating stone obelisk torso + orbiting shoulder blocks, zero face)
      const torso = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.92, 0)), primaryMat);
      torso.scale.set(0.95, 1.35, 0.8);
      torso.position.y = 0.15;
      bodyGroup.add(torso);

      const helm = new THREE.Mesh(track(new THREE.CylinderGeometry(0.36, 0.48, 0.56, 6)), darkMat);
      helm.position.y = 1.25;
      bodyGroup.add(helm);

      // Single horizontal visor light band (strictly geometric, no eyes)
      const band = new THREE.Mesh(track(new THREE.BoxGeometry(0.54, 0.08, 0.42)), energyMat);
      band.position.set(0, 1.26, 0.16);
      bodyGroup.add(band);

      const blockGeo = track(new THREE.DodecahedronGeometry(0.38, 0));
      for (const side of [-1, 1]) {
        const sh = new THREE.Mesh(blockGeo, primaryMat);
        sh.position.set(side * 1.15, 0.45, 0.1);
        bodyGroup.add(sh);
        floatingParts.push(sh);

        const fist = new THREE.Mesh(track(new THREE.BoxGeometry(0.45, 0.58, 0.45)), darkMat);
        fist.position.set(side * 1.1, -0.45, 0.35);
        bodyGroup.add(fist);
      }
    } else {
      // Full-Visor Armored Outrider / Automaton / Sunspire Colossus (domed steel helm, pauldrons, shield, curved blade)
      const scaleAll = enemy.archetype === 'colossus' ? 1.16 : 1.0;
      bodyGroup.scale.setScalar(scaleAll);

      const cuirass = new THREE.Mesh(track(new THREE.CylinderGeometry(0.68, 0.52, 1.32, 8)), primaryMat);
      cuirass.position.y = 0.05;
      bodyGroup.add(cuirass);

      const coreEmblem = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.28, 0)), energyMat);
      coreEmblem.position.set(0, 0.2, 0.58);
      bodyGroup.add(coreEmblem);

      // Smooth Faceless Domed Visor Helm + Spire Finial
      const dome = new THREE.Mesh(track(new THREE.CylinderGeometry(0.34, 0.44, 0.58, 8)), darkMat);
      dome.position.y = 1.04;
      bodyGroup.add(dome);
      const finial = new THREE.Mesh(track(new THREE.ConeGeometry(0.14, 0.42, 6)), energyMat);
      finial.position.y = 1.5;
      bodyGroup.add(finial);

      // Pauldrons
      for (const side of [-1, 1]) {
        const pauldron = new THREE.Mesh(track(new THREE.DodecahedronGeometry(0.36, 0)), primaryMat);
        pauldron.position.set(side * 0.92, 0.52, 0);
        bodyGroup.add(pauldron);
        floatingParts.push(pauldron);
      }

      // Shield left + Blade right
      const shield = new THREE.Mesh(track(new THREE.CylinderGeometry(0.62, 0.62, 0.12, 8)), darkMat);
      shield.rotation.x = Math.PI / 2;
      shield.rotation.z = 0.2;
      shield.position.set(-0.98, -0.05, 0.48);
      bodyGroup.add(shield);

      const blade = new THREE.Mesh(track(new THREE.BoxGeometry(0.14, 1.55, 0.24)), energyMat);
      blade.position.set(1.04, 0.22, 0.35);
      blade.rotation.z = -0.22;
      bodyGroup.add(blade);
      floatingParts.push(blade);
    }

    // Hit sparks
    const sparks: { m: THREE.Mesh; v: THREE.Vector3; life: number }[] = [];
    const sparkGeo = track(new THREE.OctahedronGeometry(0.09, 0));
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(sparkGeo, energyMat);
      m.visible = false;
      scene.add(m);
      sparks.push({ m, v: new THREE.Vector3(), life: 0 });
    }

    const burstSparks = (crit: boolean) => {
      for (let i = 0; i < (crit ? 18 : 10); i++) {
        const s = sparks[i];
        s.m.visible = true;
        s.m.position.set((Math.random() - 0.5) * 0.6, 0.2 + (Math.random() - 0.5) * 0.7, 0.5);
        const spd = crit ? 4.2 : 2.5;
        s.v.set((Math.random() - 0.5) * spd * 1.5, 0.8 + Math.random() * spd, (Math.random() - 0.2) * spd);
        s.life = crit ? 0.75 : 0.45;
      }
    };

    let rafId = 0;
    let last = performance.now();
    let t = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      // Living construct hover & stance sway
      bodyGroup.position.y = Math.sin(t * (fightingRef.current ? 3.2 : 1.8)) * 0.12;
      bodyGroup.rotation.y = Math.sin(t * 1.1) * 0.22;
      ringMesh.rotation.z += dt * 0.65;

      floatingParts.forEach((p, idx) => {
        p.position.y += Math.sin(t * 3.4 + idx * 1.7) * 0.0025;
      });

      if (hitPulseRef.current.v > 0) {
        if (hitPulseRef.current.v === 1) burstSparks(hitPulseRef.current.crit);
        const p = hitPulseRef.current.v;
        bodyGroup.position.z = -Math.sin(p * Math.PI) * (hitPulseRef.current.crit ? 0.55 : 0.3);
        bodyGroup.rotation.x = -Math.sin(p * Math.PI) * 0.22;
        primaryMat.emissive.set(hitPulseRef.current.crit ? '#ffae2b' : '#d4483b');
        primaryMat.emissiveIntensity = p * 0.65;
        hitPulseRef.current.v = Math.max(0, p - dt * 4.2);
      } else {
        bodyGroup.position.z *= 0.85;
        bodyGroup.rotation.x *= 0.85;
        primaryMat.emissiveIntensity = 0;
      }

      for (const s of sparks) {
        if (s.life > 0) {
          s.life -= dt;
          s.v.y -= 7.2 * dt;
          s.m.position.addScaledVector(s.v, dt);
          s.m.scale.setScalar(Math.max(0.01, s.life * 1.4));
          if (s.life <= 0) s.m.visible = false;
        }
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      disposables.forEach((g) => g.dispose());
      primaryMat.dispose();
      darkMat.dispose();
      energyMat.dispose();
      renderer.dispose();
    };
  }, [enemy.id]);

  return <div ref={hostRef} className="combat-three-host" aria-label={enemy.name} />;
};
