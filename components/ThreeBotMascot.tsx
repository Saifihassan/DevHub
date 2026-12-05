'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type BotMood = 'idle' | 'thinking' | 'speaking' | 'booked';

interface ThreeBotMascotProps {
  variant?: 'launcher' | 'header';
  mood?: BotMood;
}

export default function ThreeBotMascot({
  variant = 'launcher',
  mood = 'idle',
}: ThreeBotMascotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const moodRef = useRef<BotMood>(mood);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const w = container.clientWidth || (variant === 'launcher' ? 48 : 88);
    const h = container.clientHeight || (variant === 'launcher' ? 48 : 72);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    camera.position.set(0, 0.12, 5.1);

    const ambient = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(4, 6, 7);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd4d4d8, 1.0);
    rim.position.set(-5, 2, 4);
    scene.add(rim);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackG = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackM = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const botGroup = new THREE.Group();
    scene.add(botGroup);

    const shellMat = trackM(
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.18, metalness: 0.1 })
    );
    const visorMat = trackM(
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.14, metalness: 0.45 })
    );
    const obsidianMat = trackM(
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.28, metalness: 0.65 })
    );
    const chromeMat = trackM(
      new THREE.MeshStandardMaterial({ color: 0xe4e4e7, roughness: 0.14, metalness: 0.9 })
    );
    const eyeMat = trackM(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.9,
        roughness: 0.15,
      })
    );

    const headPivot = new THREE.Group();
    headPivot.position.y = 0.2;
    botGroup.add(headPivot);

    // Aerodynamic Sculpted LatheGeometry Companion Shell
    const shellPts: THREE.Vector2[] = [
      new THREE.Vector2(0.001, -0.74),
      new THREE.Vector2(0.46, -0.7),
      new THREE.Vector2(0.76, -0.36),
      new THREE.Vector2(0.84, 0.08),
      new THREE.Vector2(0.74, 0.52),
      new THREE.Vector2(0.44, 0.78),
      new THREE.Vector2(0.001, 0.85),
    ];
    const craniumGeo = trackG(new THREE.LatheGeometry(shellPts, 32));
    const cranium = new THREE.Mesh(craniumGeo, shellMat);
    cranium.scale.set(1.06, 0.94, 0.94);
    headPivot.add(cranium);

    // Seamless Curved Obsidian Glass Wraparound Visor
    const visorGeo = trackG(
      new THREE.CylinderGeometry(0.83, 0.83, 0.56, 30, 1, false, -Math.PI * 0.36, Math.PI * 0.72)
    );
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.03, 0.03);
    headPivot.add(visor);

    // Sleek Monochrome White Optical Eyes
    const eyeGeo = trackG(new THREE.CapsuleGeometry(0.068, 0.13, 8, 16));
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.26, 0.08, 0.81);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.26, 0.08, 0.81);
    headPivot.add(leftEye, rightEye);

    // Equalizer Mouth Bars on Visor Bottom
    const eqBars: THREE.Mesh[] = [];
    const barGeo = trackG(new THREE.BoxGeometry(0.06, 0.09, 0.05));
    for (let i = -1; i <= 1; i++) {
      const bar = new THREE.Mesh(barGeo, eyeMat);
      bar.position.set(i * 0.12, -0.17, 0.82);
      headPivot.add(bar);
      eqBars.push(bar);
    }

    // Obsidian & Chrome Ear Rings
    const earGeo = trackG(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 22));
    const earL = new THREE.Mesh(earGeo, obsidianMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.88, 0.02, 0);

    const earR = new THREE.Mesh(earGeo, obsidianMat);
    earR.rotation.z = Math.PI / 2;
    earR.position.set(0.88, 0.02, 0);
    headPivot.add(earL, earR);

    // Twisted Neural Crown Halo Ring
    const haloGeo = trackG(new THREE.TorusKnotGeometry(1.18, 0.032, 72, 12, 2, 3));
    const halo = new THREE.Mesh(haloGeo, chromeMat);
    halo.rotation.x = Math.PI / 2.5;
    halo.position.y = 0.2;
    botGroup.add(halo);

    // Floating Faceted Obsidian Chest Prism
    const chestGeo = trackG(new THREE.OctahedronGeometry(0.46, 0));
    const chest = new THREE.Mesh(chestGeo, obsidianMat);
    chest.position.y = -0.94;
    chest.scale.set(1.15, 0.72, 0.9);
    botGroup.add(chest);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = container.clientWidth || w;
      const nh = container.clientHeight || h;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderLoop = () => {
      const t = (performance.now() - startTime) * 0.001;
      const currentMood = moodRef.current;

      if (!prefersReducedMotion) {
        const bobAmp = currentMood === 'speaking' ? 0.09 : 0.055;
        const bobSpeed = currentMood === 'thinking' ? 3.5 : 1.9;
        botGroup.position.y = Math.sin(t * bobSpeed) * bobAmp;

        const targetRotY =
          currentMood === 'booked'
            ? t * 2.4
            : pointer.x * 0.38 + Math.sin(t * 0.9) * 0.14;
        const targetRotX =
          -pointer.y * 0.2 + (currentMood === 'speaking' ? Math.sin(t * 7) * 0.06 : 0);

        headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, targetRotY, 0.08);
        headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, targetRotX, 0.08);

        const blinkCycle = t % 4.0;
        const eyeScaleY = blinkCycle > 3.92 ? 0.12 : 1.0;
        leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, eyeScaleY, 0.45);
        rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, eyeScaleY, 0.45);

        eqBars.forEach((bar, idx) => {
          const active = currentMood === 'speaking' || currentMood === 'thinking';
          const hScale = active ? 0.5 + Math.abs(Math.sin(t * 8 + idx * 1.1)) * 1.5 : 0.3;
          bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, hScale, 0.25);
        });

        halo.rotation.z = t * (currentMood === 'thinking' ? 2.2 : 0.45);
        chest.rotation.y = -t * 0.8;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderLoop();
    } else {
      const tick = () => {
        rafId = window.requestAnimationFrame(tick);
        if (!document.hidden) {
          renderLoop();
        }
      };
      tick();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  if (!webglReady) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="20" height="16" rx="6" fill="#09090b" />
          <circle cx="10.5" cy="13.5" r="2" fill="#ffffff" />
          <circle cx="17.5" cy="13.5" r="2" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
