"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
export type Setup = (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => (time: number) => void;
/** Shared Three.js lifecycle: resize, off-screen and pause handling, reduced motion, cleanup. */
export function useScene(setup: Setup) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    const update = setup(scene, camera);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let time = 0, last = 0, visible = true;
    const draw = () => { update(time); renderer.render(scene, camera); };
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / Math.max(el.clientHeight, 1);
      camera.updateProjectionMatrix();
      draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    if (!still) renderer.setAnimationLoop((now) => {
      const delta = Math.min(now - last, 50) / 1000;
      last = now;
      if (!visible || document.documentElement.hasAttribute("data-paused")) return;
      time += delta;
      draw();
    });
    return () => {
      renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [setup]);
  return ref;
}
