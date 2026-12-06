"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const R = 2.2;
const SIGNAL = new THREE.Color("#ff5a1f");
const UP = new THREE.Color("#3ddc84");
const HOME: [number, number] = [35.34, 33.32]; // Kyrenia
const PLACES: [number, number][] = [
  [13.45, -16.58], // Banjul
  [52.52, 13.4], // Berlin
  [51.5, -0.12], // London
  [40.7, -74], // New York
  [6.45, 3.4], // Lagos
  [25.2, 55.27], // Dubai
];

function toVec(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function dotSphere(count: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = i * 2.399963229728653; // golden angle
    pos[i * 3] = Math.cos(th) * rad * R;
    pos[i * 3 + 1] = y * R;
    pos[i * 3 + 2] = Math.sin(th) * rad * R;
  }
  return pos;
}

function World({
  progress,
  pointer,
  still,
}: {
  progress?: MotionValue<number>;
  pointer: React.RefObject<{ x: number; y: number }>;
  still: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const { size } = useThree();
  const wide = size.width > 900;

  const dots = useMemo(() => dotSphere(2800), []);
  const home = useMemo(() => toVec(...HOME), []);

  const arcs = useMemo(
    () =>
      PLACES.map(([lat, lon], i) => {
        const end = toVec(lat, lon);
        const mid = home.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.45);
        const curve = new THREE.QuadraticBezierCurve3(home, mid, end);
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)),
          new THREE.LineBasicMaterial({ color: SIGNAL, transparent: true, opacity: 0.35 }),
        );
        return { curve, end, line, offset: i / PLACES.length };
      }),
    [home],
  );

  const travellers = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const outward = useMemo(() => home.clone().multiplyScalar(2), [home]);

  useEffect(() => {
    rings.current.forEach((r) => r?.lookAt(outward));
  }, [outward]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = progress?.get() ?? 0;
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;

    if (!still) spin.current += 0.0016;
    const targetY = -0.9 + spin.current + px * 0.5 + p * 1.6;
    const targetX = 0.35 + py * 0.25 + p * 0.2;
    g.rotation.y += (targetY - g.rotation.y) * 0.05;
    g.rotation.x += (targetX - g.rotation.x) * 0.05;

    // On scroll the globe drifts toward the centre and grows, like zooming in.
    const baseX = wide ? 1.75 : 0;
    g.position.x = THREE.MathUtils.lerp(baseX, 0, p);
    g.position.y = (wide ? 0 : 1.8) - p * 0.6;
    g.scale.setScalar((wide ? 0.88 : 0.5) * (1 + p * 0.45));

    travellers.current.forEach((m, i) => {
      if (!m) return;
      const k = (t * 0.28 + arcs[i].offset) % 1;
      m.position.copy(arcs[i].curve.getPoint(k));
    });
    rings.current.forEach((m, i) => {
      if (!m) return;
      const k = (t * 0.6 + i / 3) % 1;
      m.scale.setScalar(1 + k * 6);
      (m.material as THREE.MeshBasicMaterial).opacity = 1 - k;
    });
  });

  return (
    <group ref={group} rotation={[0.35, -0.9, 0]}>
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#0b0b0a" />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#8a8677" size={0.03} transparent opacity={0.85} />
      </points>

      <mesh position={home}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={SIGNAL} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={home}
          ref={(m) => {
            rings.current[i] = m;
          }}
        >
          <ringGeometry args={[0.08, 0.1, 48]} />
          <meshBasicMaterial color={SIGNAL} transparent side={THREE.DoubleSide} />
        </mesh>
      ))}

      {arcs.map((a, i) => (
        <group key={i}>
          <primitive object={a.line} />
          <mesh position={a.end}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color={UP} />
          </mesh>
          <mesh
            ref={(m) => {
              travellers.current[i] = m;
            }}
          >
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color="#ffd2bf" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Globe({ progress }: { progress?: MotionValue<number> }) {
  const pointer = useRef({ x: 0, y: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Stop rendering when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrap.current) io.observe(wrap.current);

    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={visible && !still ? "always" : "demand"}
      >
        <World progress={progress} pointer={pointer} still={still} />
      </Canvas>
    </div>
  );
}
