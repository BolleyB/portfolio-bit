export default function PanelShell({ title, children, onClose, fx = null }) {
  return (
    <div
      style={{
        width: "min(1040px, 94vw)",
        maxHeight: "84vh",
        overflow: "hidden",
        borderRadius: 18,
        background: "rgba(12,14,18,0.92)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 30px 100px rgba(0,0,0,0.55)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        }}
      >
        <div style={{ fontWeight: 900, letterSpacing: 0.4 }}>{title}</div>
        <button
          onClick={onClose}
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.16)",
            padding: "8px 10px",
            borderRadius: 10,
            cursor: "pointer",
          }}
        >
          Esc
        </button>
      </div>

      {/* Screen area */}
      <div style={{ position: "relative" }}>
        {fx}
        <div style={{ padding: 16 }}>{children}</div>
      </div>
    </div>
  );
}
