'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface KineticPiece {
  mesh: THREE.Object3D;
  basePos: THREE.Vector3;
  rotSpeed: THREE.Vector3;
  floatSpeed: number;
  floatAmp: number;
  phase: number;
  scrollFactor: number;
  baseScale: number;
}

export default function ThreeBackground({
  intensity = 'hero',
}: {
  intensity?: 'hero' | 'subtle';
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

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

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#f4f4f5', 18, 46);

    const camera = new THREE.PerspectiveCamera(isMobile ? 54 : 40, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 23 : 19);

    // Architectural Monochrome Studio Lighting (3-point highlight + specular rim)
    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(10, 14, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.15);
    rimLight.position.set(-14, -8, 10);
    scene.add(rimLight);

    const specularPoint = new THREE.PointLight(0xffffff, 2.2, 34);
    specularPoint.position.set(6, 5, 10);
    scene.add(specularPoint);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Pure Black, White Porcelain, Brushed Chrome & Frosted Glass Materials
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf4f4f5,
      roughness: 0.14,
      metalness: 0.9,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.25,
      metalness: 0.65,
    });
    const porcelainMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.08,
    });
    const frostedMat = new THREE.MeshPhysicalMaterial({
      color: 0xe4e4e7,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.55,
      thickness: 0.7,
      transparent: true,
      opacity: intensity === 'hero' ? 0.8 : 0.55,
    });
    const wireBlackMat = new THREE.LineBasicMaterial({
      color: 0x18181b,
      transparent: true,
      opacity: intensity === 'hero' ? 0.2 : 0.12,
    });

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const pieces: KineticPiece[] = [];

    const addPiece = (
      mesh: THREE.Object3D,
      pos: [number, number, number],
      scale: number,
      rot: [number, number, number],
      amp: number,
      speed: number,
      idx: number
    ) => {
      const spreadX = isMobile ? pos[0] * 0.52 : pos[0];
      const spreadY = isMobile ? pos[1] * 0.82 : pos[1];
      const finalScale = scale * (isMobile ? 0.78 : 1);

      mesh.position.set(spreadX, spreadY, pos[2]);
      mesh.scale.setScalar(finalScale);
      mesh.rotation.set(idx * 0.4, idx * 0.7, idx * 0.25);
      worldGroup.add(mesh);

      pieces.push({
        mesh,
        basePos: new THREE.Vector3(spreadX, spreadY, pos[2]),
        rotSpeed: new THREE.Vector3(rot[0], rot[1], rot[2]),
        floatSpeed: speed,
        floatAmp: amp,
        phase: idx * 0.85,
        scrollFactor: 0.35 + (idx % 4) * 0.15,
        baseScale: finalScale,
      });
    };

    // 1. Focal Sweeping TorusKnot (Obsidian Satin Black + Chrome Core Ring)
    const focalGroup = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(1.75, 0.36, 128, 22, 2, 3);
    const haloGeo = new THREE.TorusGeometry(2.65, 0.045, 12, 64);
    disposableGeometries.push(knotGeo, haloGeo);
    focalGroup.add(new THREE.Mesh(knotGeo, obsidianMat));
    const focalHalo = new THREE.Mesh(haloGeo, chromeMat);
    focalHalo.rotation.x = Math.PI / 3;
    focalGroup.add(focalHalo);
    addPiece(focalGroup, [7.8, 0.8, -4.5], 1.15, [0.1, 0.24, 0.08], 0.42, 0.42, 0);

    // 2. Sculpted Multi-Ring Gyroscopic Gimbal (Porcelain + Obsidian Sphere Core)
    const gimbalGroup = new THREE.Group();
    const r1Geo = new THREE.TorusGeometry(1.45, 0.08, 16, 48);
    const r2Geo = new THREE.TorusGeometry(1.08, 0.06, 14, 48);
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    disposableGeometries.push(r1Geo, r2Geo, coreGeo);
    const r1 = new THREE.Mesh(r1Geo, obsidianMat);
    const r2 = new THREE.Mesh(r2Geo, chromeMat);
    r2.rotation.y = Math.PI / 2.2;
    const coreMesh = new THREE.Mesh(coreGeo, frostedMat);
    gimbalGroup.add(r1, r2, coreMesh);
    addPiece(gimbalGroup, [-9.4, 3.6, -5.8], 1.15, [-0.14, 0.22, 0.1], 0.38, 0.48, 1);

    // 3. Stacked Beveled Glass & Obsidian Monolith Slabs
    const slabShape = new THREE.Shape();
    slabShape.moveTo(-0.9, -0.9);
    slabShape.lineTo(0.9, -0.9);
    slabShape.lineTo(0.9, 0.9);
    slabShape.lineTo(-0.9, 0.9);
    slabShape.closePath();

    const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 4,
    });
    slabGeo.center();
    disposableGeometries.push(slabGeo);

    const monoCluster = new THREE.Group();
    const s1 = new THREE.Mesh(slabGeo, porcelainMat);
    s1.position.set(0, -0.28, 0);
    const s2 = new THREE.Mesh(slabGeo, obsidianMat);
    s2.position.set(0.32, 0.34, 0.24);
    s2.scale.setScalar(0.66);
    const sEdges = new THREE.EdgesGeometry(slabGeo);
    disposableGeometries.push(sEdges);
    monoCluster.add(s1, s2, new THREE.LineSegments(sEdges, wireBlackMat));
    addPiece(monoCluster, [10.2, -3.9, -5.2], 1.1, [0.12, -0.18, 0.06], 0.34, 0.38, 2);

    // 4. Translucent Glass Faceted Octahedron inside Black Wire Cage
    const crystalGroup = new THREE.Group();
    const crystGeo = new THREE.OctahedronGeometry(1.15, 0);
    const cageGeo = new THREE.BoxGeometry(2.05, 2.05, 2.05);
    const cageEdge = new THREE.EdgesGeometry(cageGeo);
    disposableGeometries.push(crystGeo, cageGeo, cageEdge);
    crystalGroup.add(new THREE.Mesh(crystGeo, frostedMat));
    crystalGroup.add(new THREE.LineSegments(cageEdge, wireBlackMat));
    addPiece(crystalGroup, [-8.8, -4.4, -6.5], 1.05, [0.16, 0.2, -0.12], 0.36, 0.45, 3);

    // 5. Sleek Chromed Sculpted Mobius Ribbon Torus
    const ringGeo = new THREE.TorusKnotGeometry(1.1, 0.22, 96, 16, 3, 2);
    disposableGeometries.push(ringGeo);
    const ribbon = new THREE.Mesh(ringGeo, chromeMat);
    addPiece(ribbon, [2.2, 5.8, -9.8], 1.15, [-0.1, 0.16, 0.08], 0.3, 0.35, 4);

    // 6. Floating Black Ceramic Cylinder Monolith
    const colGeo = new THREE.CylinderGeometry(0.68, 0.68, 2.1, 24);
    disposableGeometries.push(colGeo);
    const col = new THREE.Mesh(colGeo, obsidianMat);
    addPiece(col, [-2.4, -6.2, -10.5], 1.05, [0.12, -0.14, 0.1], 0.28, 0.34, 5);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let scrollYTarget = window.scrollY || 0;
    let scrollYCurrent = scrollYTarget;

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollYTarget = window.scrollY || 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const mobile = w < 768;
      camera.fov = mobile ? 54 : 40;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      const elapsed = (performance.now() - startTime) * 0.001;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;
      scrollYCurrent += (scrollYTarget - scrollYCurrent) * 0.055;

      worldGroup.rotation.y = pointerCurrent.x * 0.12;
      worldGroup.rotation.x = -pointerCurrent.y * 0.08;
      worldGroup.position.y = Math.min(3.2, scrollYCurrent * 0.0011);

      const scrollRad = scrollYCurrent * 0.00055;

      for (let i = 0; i < pieces.length; i++) {
        const s = pieces[i];
        s.mesh.position.y = s.basePos.y + Math.sin(elapsed * s.floatSpeed + s.phase) * s.floatAmp;
        s.mesh.position.x =
          s.basePos.x + Math.cos(elapsed * s.floatSpeed * 0.65 + s.phase) * (s.floatAmp * 0.3);

        s.mesh.rotation.x += s.rotSpeed.x * 0.0045;
        s.mesh.rotation.y += s.rotSpeed.y * 0.0055;
        s.mesh.rotation.z = s.phase + scrollRad * s.scrollFactor;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      const animate = () => {
        animId = window.requestAnimationFrame(animate);
        if (!document.hidden) {
          renderFrame();
        }
      };
      animate();
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);

      disposableGeometries.forEach((g) => g.dispose());
      chromeMat.dispose();
      obsidianMat.dispose();
      porcelainMat.dispose();
      frostedMat.dispose();
      wireBlackMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-30 pointer-events-none overflow-hidden bg-gradient-to-br from-[#f4f4f5] via-[#ffffff] to-[#e4e4e7]"
    >
      {/* Subtle Monochrome Hairline Grid */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {webglReady ? (
        <div ref={containerRef} className="absolute inset-0 w-full h-full" />
      ) : (
        <div className="absolute inset-0">
          <div className="absolute top-24 right-16 w-28 h-28 rounded-2xl bg-white/70 backdrop-blur-xl border border-black/10 rotate-12" />
          <div className="absolute bottom-24 right-32 w-20 h-20 rounded-xl bg-black/80 -rotate-6" />
        </div>
      )}
    </div>
  );
}
