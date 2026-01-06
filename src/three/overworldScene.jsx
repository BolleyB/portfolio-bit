import Player from "./player";
import Buildings from "./buildings";
import { useKeyboard } from "../hooks/useKeyboard";
import { useGameStore } from "../store/useGameStore";
import { useEffect } from "react";

export default function OverworldScene() {
  const keys = useKeyboard();
  const enterNearby = useGameStore(s => s.enterNearby);
  const exitToOverworld = useGameStore(s => s.exitToOverworld);
  const mode = useGameStore(s => s.mode);

  useEffect(() => {
    const i = setInterval(() => {
      if (keys.current.e) { keys.current.e = false; enterNearby(); }
      if (keys.current.Escape) { keys.current.Escape = false; exitToOverworld(); }
    }, 16);
    return () => clearInterval(i);
  }, []);

  return (
    <>
      <mesh rotation-x={-Math.PI/2}>
        <planeGeometry args={[60,60]} />
        <meshStandardMaterial color="#2d6a4f" />
      </mesh>
      <Buildings disabled={mode !== "overworld"} />
      <Player keysRef={keys} disabled={mode !== "overworld"} />
    </>
  );
}
