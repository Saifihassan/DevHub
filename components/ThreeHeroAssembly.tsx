'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildDomainThreeObject, DomainObjectType, BuiltThreeObject } from '@/lib/threeObjects';

interface ModuleSpec {
  id: DomainObjectType;
  label: string;
  summary: string;
}

const MODULES: ModuleSpec[] = [
  {
    id: 'store',
    label: 'Online Store',
    summary: 'Product catalog, shopping bag, and instant WhatsApp or card checkout.',
  },
  {
    id: 'local',
    label: 'Business Site',
    summary: 'Clear service pages, Google Maps location pin, and direct call buttons.',
  },
  {
    id: 'qr',
    label: 'QR & Booking',
    summary: 'Scan-to-view digital menus and self-serve table or appointment slots.',
  },
  {
    id: 'ai',
    label: 'AI Assistant',
    summary: 'Neural chat and voice assistant trained on your exact business catalog.',
  },
];

export default function ThreeHeroAssembly() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIdxRef = useRef<number>(0);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [webglReady, setWebglReady] = useState(true);

  const stageRef = useRef<{
    builtMap: Map<DomainObjectType, BuiltThreeObject>;
  } | null>(null);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
    const stage = stageRef.current;
    if (!stage) return;

    const targetType = MODULES[activeIdx].id;
    stage.builtMap.forEach((built, key) => {
      built.group.visible = key === targetType;
    });
  }, [activeIdx]);

  useEffect(() => {
    const container = mountRef.current;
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

    const w = container.clientWidth || 380;
    const h = container.clientHeight || 250;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 50);
    camera.position.set(0, 0.35, 5.4);

    // High-Contrast Monochrome Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambient);

    const dirKey = new THREE.DirectionalLight(0xffffff, 1.65);
    dirKey.position.set(6, 10, 8);
    scene.add(dirKey);

    const dirRim = new THREE.DirectionalLight(0xd4d4d8, 1.25);
    dirRim.position.set(-7, -3, 6);
    scene.add(dirRim);

    const topSpot = new THREE.PointLight(0xffffff, 1.9, 18);
    topSpot.position.set(0, 3, 5);
    scene.add(topSpot);

    const pivot = new THREE.Group();
    scene.add(pivot);

    // Brushed Metal Disc Pedestal + Fine Outer Chrome Ring
    const pedestalGeo = new THREE.CylinderGeometry(1.48, 1.56, 0.07, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.25,
      metalness: 0.85,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.24;

    const rimRingGeo = new THREE.TorusGeometry(1.56, 0.02, 10, 64);
    const rimRingMat = new THREE.MeshStandardMaterial({
      color: 0xf4f4f5,
      roughness: 0.12,
      metalness: 0.92,
    });
    const rimRing = new THREE.Mesh(rimRingGeo, rimRingMat);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = -1.2;

    pivot.add(pedestal, rimRing);

    const builtMap = new Map<DomainObjectType, BuiltThreeObject>();
    MODULES.forEach((mod, idx) => {
      const built = buildDomainThreeObject(mod.id);
      built.group.visible = idx === 0;
      pivot.add(built.group);
      builtMap.set(mod.id, built);
    });

    stageRef.current = { builtMap };

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelY = -0.35;
    let dragVelX = 0.16;

    const dom = renderer.domElement;
    dom.style.touchAction = 'pan-y';

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragVelY += dx * 0.011;
      dragVelX = THREE.MathUtils.clamp(dragVelX + dy * 0.008, -0.55, 0.65);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 380;
      const nh = container.clientHeight || 250;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nw, nh);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderLoop = () => {
      const t = (performance.now() - startTime) * 0.001;
      const targetRotY = dragVelY + (prefersReducedMotion ? 0 : t * 0.44);
      pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, targetRotY, 0.1);
      pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, dragVelX, 0.1);

      const currentType = MODULES[activeIdxRef.current]?.id || 'store';
      const currentBuilt = builtMap.get(currentType);
      if (currentBuilt && !prefersReducedMotion) {
        currentBuilt.group.position.y = Math.sin(t * 1.65) * 0.07;
        currentBuilt.orbiters.forEach((orb, idx) => {
          orb.rotation.y += 0.015;
          orb.position.y += Math.sin(t * 2.1 + idx) * 0.002;
        });
        if (currentBuilt.scanBar) {
          currentBuilt.scanBar.position.y = 0.05 + Math.sin(t * 2.4) * 0.56;
        }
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
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      pedestalGeo.dispose();
      pedestalMat.dispose();
      rimRingGeo.dispose();
      rimRingMat.dispose();
      builtMap.forEach((b) => b.dispose());
      builtMap.clear();
      stageRef.current = null;
      renderer.dispose();

      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const activeModule = MODULES[activeIdx];

  return (
    <div className="w-full max-w-md rounded-2xl glass-light overflow-hidden">
      <div className="px-4 py-3 border-b border-black/10 flex items-center justify-between text-xs bg-white/60">
        <span className="font-semibold text-neutral-950">Interactive 3D Preview</span>
        <span className="font-mono text-[11px] text-neutral-500">Drag to spin</span>
      </div>

      {/* High-Contrast Smoked Obsidian Glass Stage */}
      {webglReady ? (
        <div
          ref={mountRef}
          className="w-full h-[205px] sm:h-[260px] bg-gradient-to-br from-neutral-900 via-neutral-950 to-black cursor-grab active:cursor-grabbing"
          aria-label={`Interactive 3D model for ${activeModule.label}`}
        />
      ) : (
        <div className="w-full h-[205px] sm:h-[260px] bg-neutral-950 text-white/70 flex items-center justify-center text-xs">
          {activeModule.label} 3D Model
        </div>
      )}

      {/* Monochrome Glass Selector Strip */}
      <div className="p-3.5 sm:p-4 border-t border-black/10 bg-white/75 space-y-2.5 sm:space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {MODULES.map((mod, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-2 py-2 sm:py-1.5 rounded-xl sm:rounded-lg text-[11px] font-medium transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                  isSelected
                    ? 'bg-neutral-950 text-white shadow-sm'
                    : 'bg-white/75 hover:bg-white text-neutral-700 border border-black/10'
                }`}
              >
                {mod.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-neutral-600 leading-relaxed pt-0.5">
          <strong className="text-neutral-950 font-semibold">{activeModule.label}: </strong>
          {activeModule.summary}
        </p>
      </div>
    </div>
  );
}
