import { useMemo, useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "../data/projects";

/* ---------------------------
   Loader
---------------------------- */
function Loading() {
  return (
    <Html center style={{ color: "white", fontFamily: "system-ui" }}>
      loading…
    </Html>
  );
}

/* ---------------------------
   3D Model Fitter + Rotator
   - auto-centers model
   - auto-fits model to view
   - multiplies by modelScale to fine-tune per project
---------------------------- */
function FitAndRotateModel({ url, modelScale = 1 }) {
  const group = useRef();
  const { scene } = useGLTF(url);

  const model = useMemo(() => scene.clone(true), [scene]);

  useMemo(() => {
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    box.getSize(size);
    box.getCenter(center);

    model.position.sub(center);

    const maxAxis = Math.max(size.x, size.y, size.z);
    const fitScale = maxAxis > 0 ? 1.4 / maxAxis : 1;


    // ✅ APPLY modelScale multiplier
    model.scale.setScalar(fitScale * modelScale);

    // ✅ DEBUG: log applied scale so you can confirm it changes
    console.log("[model]", url, { fitScale, modelScale, applied: fitScale * modelScale });
  }, [model, modelScale, url]);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.8;
  });

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

/* ---------------------------
   Model Viewer (formerly MascotViewer)
   - modelUrl: "/models/whatever.glb"
   - modelScale: number like 0.25 / 0.5 / 1.2
---------------------------- */
function MascotViewer({ modelUrl, modelScale = 1 }) {
  return (
    <div
      style={{
        height: 240,
        borderRadius: 14,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.04)",
      }}
    >
      <Canvas camera={{ position: [0, 2.4, 15], fov: 38 }}>
        <color attach="background" args={["#0b1020"]} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 3]} intensity={1.6} />
        <Environment preset="city" />
        <Suspense fallback={<Loading />}>
          <FitAndRotateModel url={modelUrl} modelScale={modelScale} />
        </Suspense>
      </Canvas>
    </div>
  );
}


/* ---------------------------
   Pokédex Panel UI
---------------------------- */
export default function PokedexPanel() {
  const list = useMemo(() => projects, []);
  const [selectedDex, setSelectedDex] = useState(list[0]?.dex ?? "");
  const p = list.find((x) => x.dex === selectedDex) ?? list[0];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 16 }}>
      {/* Left – Entries */}
      <div
        style={{
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: 12,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            fontWeight: 800,
          }}
        >
          Pokédex Entries
        </div>

        <div style={{ maxHeight: "62vh", overflow: "auto" }}>
          {list.map((item) => (
            <button
              key={item.dex}
              onClick={() => setSelectedDex(item.dex)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: 12,
                background:
                  item.dex === selectedDex
                    ? "rgba(255,255,255,0.08)"
                    : "transparent",
                color: "white",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: 12, opacity: 0.7 }}>#{item.dex}</div>
              <div style={{ fontWeight: 900 }}>{item.name}</div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>
                {item.types.join(" • ")}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right – Details + Viewer */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 }}>
        <div
          style={{
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
            padding: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontWeight: 900, fontSize: 20 }}>{p.name}</div>
            <div style={{ opacity: 0.7 }}>#{p.dex}</div>
          </div>

          <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {p.types.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div style={{ marginTop: 14 }}>
            <b>Impact</b>
            <div>{p.impact}</div>
          </div>

          <div style={{ marginTop: 14 }}>
            <b>Stack</b>
            <div>{p.stack.join(" • ")}</div>
          </div>

          <div style={{ marginTop: 14 }}>
            <b>Role</b>
            <div>{p.role}</div>
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
            {p.links.github && (
              <a
                href={p.links.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: "white" }}
              >
                GitHub ↗
              </a>
            )}
            {p.links.demo && (
              <a
                href={p.links.demo}
                target="_blank"
                rel="noreferrer"
                style={{ color: "white" }}
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>

        {/* 3D Viewer */}
        <MascotViewer modelUrl={p.model} modelScale={p.modelScale ?? 1} />
      </div>
    </div>
  );
}
