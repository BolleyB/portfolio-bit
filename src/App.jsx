import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import OverworldScene from "./three/overworldScene";
import UIOverlay from "./ui/uiOverlay";

export default function App() {
  return (
    <div style={{width:"100vw",height:"100vh"}}>
      <Canvas camera={{ position:[0,10,10], fov:50 }}>
        <ambientLight intensity={0.9}/>
        <directionalLight position={[10,20,10]} intensity={1.2}/>
        <OverworldScene/>
        <OrbitControls/>
      </Canvas>
      <UIOverlay/>
    </div>
  );
}
