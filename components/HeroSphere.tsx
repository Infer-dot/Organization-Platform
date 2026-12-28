"use client";
import * as THREE from "three";
import { useScene, type Setup } from "@/lib/useScene";
const setup: Setup = (scene, camera) => {
  camera.position.z = 4.6;
  const geo = new THREE.IcosahedronGeometry(1.8, 1);
  const group = new THREE.Group();
  group.add(
    new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: "#0b6983", transparent: true, opacity: 0.45 })),
    new THREE.Points(geo, new THREE.PointsMaterial({ color: "#00bcda", size: 0.11 })),
  );
  scene.add(group);
  return (t) => group.rotation.set(t * 0.08, t * 0.15, 0);
};
export default function HeroSphere() {
  return <div ref={useScene(setup)} className="h-full w-full" />;
}
