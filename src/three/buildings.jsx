import { useMemo } from "react";
import { useGameStore } from "../store/useGameStore";

const BUILDINGS = [
  { id:"lab", pos:[-10,1,-8], size:[4,2,4] },
  { id:"gym", pos:[10,1,-8], size:[4,2,4] },
  { id:"mart", pos:[-10,1,8], size:[4,2,4] },
  { id:"center", pos:[10,1,8], size:[4,2,4] },
];

export default function Buildings({ disabled }) {
  const setNearby = useGameStore(s => s.setNearby);

  const zones = useMemo(() => BUILDINGS.map(b => ({
    ...b,
    door:[b.pos[0],0,b.pos[2]+b.size[2]/2+1.5]
  })), []);

  window.__zones = zones;

  return (
    <group>
      {zones.map(b => (
        <mesh key={b.id} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color="#74c69d" />
        </mesh>
      ))}
    </group>
  );
}
