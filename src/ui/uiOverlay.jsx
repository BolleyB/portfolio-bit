import { useGameStore } from "../store/useGameStore";
import PanelShell from "./panelShell";
import PokedexPanel from "./pokedexPanel";
import PokedexFx from "./pokedexFx";

export default function UIOverlay() {
  const mode = useGameStore((s) => s.mode);
  const nearby = useGameStore((s) => s.nearby);
  const exitToOverworld = useGameStore((s) => s.exitToOverworld);

  return (
    <>
      {/* bottom hint */}
      <div
        style={{
          position: "absolute",
          left: 18,
          bottom: 18,
          padding: "10px 12px",
          borderRadius: 12,
          background: "rgba(0,0,0,0.55)",
          color: "white",
          border: "1px solid rgba(255,255,255,0.12)",
          fontFamily: "system-ui",
          pointerEvents: "none",
          zIndex: 1000,
        }}
      >
        {nearby ? (
          <span>
            Press <b>E</b> to enter {nearby.toUpperCase()} • Press <b>Esc</b> to close
          </span>
        ) : (
          <span>
            Move: <b>WASD</b> • Enter: <b>E</b>
          </span>
        )}
      </div>

      {/* Pokédex Panel */}
      {mode === "pokedex" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            zIndex: 999,
          }}
        >
          <PanelShell
            title="Pokédex • Projects"
            onClose={exitToOverworld}
            fx={<PokedexFx />}
          >
            <PokedexPanel />
          </PanelShell>
        </div>
      )}

      {/* About */}
      {mode === "about" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            zIndex: 999,
          }}
        >
          <PanelShell title="Lab • About" onClose={exitToOverworld}>
            <div style={{ opacity: 0.9, lineHeight: 1.6 }}>
              <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>
                About
              </div>
              <div>
                Add your short story here: what you build, what you care about, and
                what you’re looking for.
              </div>
            </div>
          </PanelShell>
        </div>
      )}

      {/* Skills */}
      {mode === "skills" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            zIndex: 999,
          }}
        >
          <PanelShell title="Mart • Skills" onClose={exitToOverworld}>
            <div style={{ opacity: 0.9, lineHeight: 1.6 }}>
              <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>
                Skills
              </div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>Frontend: React, Three.js, UI/UX</li>
                <li>Backend: FastAPI, Node, APIs</li>
                <li>AI/Data: RAG, Vector DBs, Python</li>
                <li>DevOps: Docker, Cloud deploys</li>
              </ul>
            </div>
          </PanelShell>
        </div>
      )}

      {/* Contact */}
      {mode === "contact" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            zIndex: 999,
          }}
        >
          <PanelShell title="PokéCenter • Contact" onClose={exitToOverworld}>
            <div style={{ opacity: 0.9, lineHeight: 1.6 }}>
              <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>
                Contact
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                <a href="mailto:you@example.com" style={{ color: "white" }}>
                  you@example.com
                </a>
                <a href="https://github.com/yourname" target="_blank" rel="noreferrer" style={{ color: "white" }}>
                  GitHub ↗
                </a>
                <a href="https://www.linkedin.com/in/yourname" target="_blank" rel="noreferrer" style={{ color: "white" }}>
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </PanelShell>
        </div>
      )}
    </>
  );
}
