'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildDomainThreeObject, DomainObjectType } from '@/lib/threeObjects';

export default function ThreeDomainCard({
  type,
  hovered = false,
}: {
  type: DomainObjectType;
  hovered?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef<boolean>(hovered);
  const isVisibleRef = useRef<boolean>(true);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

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

    const w = container.clientWidth || 240;
    const h = container.clientHeight || 160;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 40);
    camera.position.set(0, 0.3, 5.2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(6, 9, 8);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd4d4d8, 1.15);
    rim.position.set(-7, -3, 6);
    scene.add(rim);

    const frontSpec = new THREE.PointLight(0xffffff, 1.5, 16);
    frontSpec.position.set(0, 2, 5);
    scene.add(frontSpec);

    const built = buildDomainThreeObject(type);
    built.group.rotation.y = -0.35;
    built.group.rotation.x = 0.14;
    scene.add(built.group);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 240;
      const nh = container.clientHeight || 160;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nw, nh);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      const t = (performance.now() - startTime) * 0.001;
      const speedBoost = hoveredRef.current ? 1.85 : 1.0;

      built.group.rotation.y += prefersReducedMotion ? 0 : 0.0085 * speedBoost;
      built.group.position.y = prefersReducedMotion ? 0 : Math.sin(t * 1.6) * 0.075;
      const targetScale = hoveredRef.current ? 1.08 : 1.0;
      built.group.scale.setScalar(THREE.MathUtils.lerp(built.group.scale.x, targetScale, 0.08));

      built.orbiters.forEach((orb, idx) => {
        if (!prefersReducedMotion) {
          orb.rotation.y += 0.015 * speedBoost;
          orb.position.y += Math.sin(t * 2.2 + idx) * 0.002;
        }
      });

      if (built.scanBar && !prefersReducedMotion) {
        built.scanBar.position.y = 0.05 + Math.sin(t * 2.4) * 0.56;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      const tick = () => {
        rafId = window.requestAnimationFrame(tick);
        if (isVisibleRef.current && !document.hidden) {
          renderFrame();
        }
      };
      tick();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      built.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [type]);

  if (!webglReady) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-neutral-400">
        3D Preview
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}
