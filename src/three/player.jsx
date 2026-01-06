import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useGameStore } from "../store/useGameStore";

export default function Player({ keysRef, disabled }) {
  const ref = useRef();
  const setNearby = useGameStore(s => s.setNearby);

  useFrame((state, dt) => {
    if (!ref.current || disabled) return;

    const p = ref.current.position;
    const k = keysRef.current;
    const speed = 6;

    if (k.w) p.z -= speed * dt;
    if (k.s) p.z += speed * dt;
    if (k.a) p.x -= speed * dt;
    if (k.d) p.x += speed * dt;

    state.camera.position.lerp({ x:p.x, y:10, z:p.z+10 }, 0.08);
    state.camera.lookAt(p.x,0,p.z);

    let near = null;
    for (const z of window.__zones || []) {
      const dx = p.x - z.door[0];
      const dz = p.z - z.door[2];
      if (Math.sqrt(dx*dx + dz*dz) < 2.2) near = z.id;
    }
    setNearby(near);
  });

  return (
    <mesh ref={ref} position={[0,0.7,0]}>
      <capsuleGeometry args={[0.4,0.8]} />
      <meshStandardMaterial color="#ffd166" />
    </mesh>
  );
}
