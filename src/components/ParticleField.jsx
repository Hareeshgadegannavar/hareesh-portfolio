
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const pointsRef = useRef();
  const pointerMotion = useRef({ speed: 0, velocityX: 0, velocityY: 0 });
  const lastPointer = useRef(null);
  const lastScroll = useRef({ position: 0, time: 0 });

  const positions = useMemo(() => {
    const count = 1000;
    const values = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      values[i * 3] = (Math.random() - 0.5) * 18;
      values[i * 3 + 1] = (Math.random() - 0.5) * 12;
      values[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    return values;
  }, []);

  useEffect(() => {
    function handlePointerMove(event) {
      const now = performance.now();
      const previous = lastPointer.current;

      if (previous) {
        const elapsed = Math.max(now - previous.time, 16);
        const deltaX = event.clientX - previous.x;
        const deltaY = event.clientY - previous.y;
        const motion = pointerMotion.current;

        motion.speed = Math.max(
          motion.speed,
          Math.min(Math.hypot(deltaX, deltaY) / elapsed / 0.85, 1),
        );
        motion.velocityX = THREE.MathUtils.clamp(deltaX / elapsed / 1.4, -1, 1);
        motion.velocityY = THREE.MathUtils.clamp(deltaY / elapsed / 1.4, -1, 1);
      }

      lastPointer.current = {
        x: event.clientX,
        y: event.clientY,
        time: now,
      };
    }

    function handleScroll() {
      const now = performance.now();
      const previous = lastScroll.current;
      const position = window.scrollY;
      const elapsed = Math.max(now - previous.time, 16);
      const distance = position - previous.position;
      const motion = pointerMotion.current;

      motion.speed = Math.max(
        motion.speed,
        Math.min(Math.abs(distance) / elapsed / 0.85, 1),
      );
      motion.velocityY = THREE.MathUtils.clamp(distance / elapsed / 1.4, -1, 1);
      lastScroll.current = { position, time: now };
    }

    lastScroll.current = { position: window.scrollY, time: performance.now() };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;

    const motion = pointerMotion.current;
    pointsRef.current.rotation.y +=
      delta * (0.04 + motion.speed * 0.6) + motion.velocityX * delta * 0.15;
    pointsRef.current.rotation.x +=
      delta * (0.015 + motion.speed * 0.3) - motion.velocityY * delta * 0.1;

    motion.speed = THREE.MathUtils.damp(motion.speed, 0, 3, delta);
    motion.velocityX = THREE.MathUtils.damp(motion.velocityX, 0, 5, delta);
    motion.velocityY = THREE.MathUtils.damp(motion.velocityY, 0, 5, delta);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#ff174f"
        size={0.05}
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function GlowingOrb() {
  const orbRef = useRef();

  useFrame((_, delta) => {
    if (!orbRef.current) return;

    orbRef.current.rotation.y += delta * 0.14;
    orbRef.current.rotation.x += delta * 0.07;
  });

  return (
    <mesh ref={orbRef} position={[4, 0, -3]}>
      <icosahedronGeometry args={[3.2, 2]} />
      <meshBasicMaterial
        color="#ff174f"
        wireframe
        transparent
        opacity={0.65}
      />
    </mesh>
  );
}

export default function ParticleField() {
  return (
    <div className="particle-background">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={1}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#08070d"]} />
        <Particles />
        <GlowingOrb />
      </Canvas>
    </div>
  );
}
