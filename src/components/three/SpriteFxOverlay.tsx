import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SpriteFxOverlayProps {
  accentColor: string;
  secondaryColor?: string;
  burstNonce: number;
  bigBurst?: boolean;
  ambientActive?: boolean;
}

// Lightweight Three.js WebGL 3D Particle, Orbiting Spark & Shockwave Ring FX Layer
export const SpriteFxOverlay: React.FC<SpriteFxOverlayProps> = ({
  accentColor,
  secondaryColor = '#fff3c4',
  burstNonce,
  bigBurst = false,
  ambientActive = true
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const burstRef = useRef<{ trigger: boolean; big: boolean }>({ trigger: false, big: false });
  const activeRef = useRef(ambientActive);
  activeRef.current = ambientActive;

  useEffect(() => {
    if (burstNonce > 0) {
      burstRef.current = { trigger: true, big: bigBurst };
    }
  }, [burstNonce, bigBurst]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const w = container.clientWidth || 320;
    const h = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const light = new THREE.PointLight(accentColor, 2.5, 12);
    light.position.set(0, 1, 3);
    scene.add(light);
    scene.add(new THREE.AmbientLight('#ffffff', 0.9));

    // Expanding shockwave ring on hit/break
    const ringGeo = new THREE.RingGeometry(0.45, 0.58, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const shockRing = new THREE.Mesh(ringGeo, ringMat);
    scene.add(shockRing);

    // 3D faceted burst shards
    const shardGeo = new THREE.OctahedronGeometry(0.09, 0);
    const matA = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.7,
      flatShading: true
    });
    const matB = new THREE.MeshStandardMaterial({
      color: secondaryColor,
      emissive: secondaryColor,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.8,
      flatShading: true
    });

    const shards: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number; maxLife: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const mesh = new THREE.Mesh(shardGeo, i % 2 === 0 ? matA : matB);
      mesh.visible = false;
      scene.add(mesh);
      shards.push({ mesh, vel: new THREE.Vector3(), life: 0, maxLife: 0.6 });
    }

    // Gentle floating ambient motes orbiting the sprite
    const motes: { mesh: THREE.Mesh; angle: number; radius: number; yBase: number; speed: number }[] = [];
    const moteGeo = new THREE.OctahedronGeometry(0.045, 0);
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(moteGeo, i % 3 === 0 ? matB : matA);
      scene.add(mesh);
      motes.push({
        mesh,
        angle: (i / 12) * Math.PI * 2,
        radius: 1.15 + Math.random() * 0.65,
        yBase: (Math.random() - 0.5) * 1.6,
        speed: 0.45 + Math.random() * 0.55
      });
    }

    let ringLife = 0;
    let ringMaxScale = 2.6;

    const triggerBurst = (big: boolean) => {
      ringLife = 1;
      ringMaxScale = big ? 3.8 : 2.3;
      const count = big ? shards.length : 14;
      for (let i = 0; i < count; i++) {
        const s = shards[i];
        s.mesh.visible = true;
        s.mesh.position.set((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, 0.2);
        const speed = big ? 3.2 + Math.random() * 2.8 : 1.8 + Math.random() * 1.8;
        const theta = Math.random() * Math.PI * 2;
        s.vel.set(Math.cos(theta) * speed, Math.sin(theta) * speed + (big ? 1.5 : 0.8), (Math.random() - 0.2) * 1.5);
        s.maxLife = big ? 0.85 : 0.52;
        s.life = s.maxLife;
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

      if (burstRef.current.trigger) {
        triggerBurst(burstRef.current.big);
        burstRef.current.trigger = false;
      }

      // Ambient orbiting motes
      for (const m of motes) {
        m.mesh.visible = activeRef.current;
        if (!activeRef.current) continue;
        m.angle += dt * m.speed;
        m.mesh.position.set(
          Math.cos(m.angle) * m.radius,
          m.yBase + Math.sin(t * 2.1 + m.angle) * 0.28,
          Math.sin(m.angle) * 0.65
        );
        m.mesh.rotation.x += dt * 2.4;
        m.mesh.rotation.y += dt * 3.1;
      }

      // Shockwave ring
      if (ringLife > 0) {
        ringLife = Math.max(0, ringLife - dt * 3.4);
        const prog = 1 - ringLife;
        shockRing.scale.setScalar(0.5 + prog * ringMaxScale);
        ringMat.opacity = ringLife * 0.72;
      } else {
        ringMat.opacity = 0;
      }

      // Shards physics
      for (const s of shards) {
        if (s.life > 0) {
          s.life -= dt;
          s.vel.y -= 7.5 * dt;
          s.mesh.position.addScaledVector(s.vel, dt);
          s.mesh.rotation.x += dt * 9;
          s.mesh.rotation.y += dt * 7;
          const sc = Math.max(0.01, (s.life / s.maxLife) * 1.35);
          s.mesh.scale.setScalar(sc);
          if (s.life <= 0) s.mesh.visible = false;
        }
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 320;
      const nh = container.clientHeight || 280;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      ringGeo.dispose();
      ringMat.dispose();
      shardGeo.dispose();
      moteGeo.dispose();
      matA.dispose();
      matB.dispose();
      renderer.dispose();
    };
  }, [accentColor, secondaryColor]);

  return <div ref={hostRef} className="three-fx-overlay" aria-hidden="true" />;
};
