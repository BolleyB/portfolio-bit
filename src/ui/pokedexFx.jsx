export default function PokedexFx() {
  return (
    <>
      {/* Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.18,
          mixBlendMode: "overlay",
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, rgba(0,0,0,0) 3px, rgba(0,0,0,0) 6px)",
        }}
      />

      {/* Soft glow */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          pointerEvents: "none",
          opacity: 0.55,
          filter: "blur(18px)",
          background:
            "radial-gradient(circle at 30% 20%, rgba(80,255,160,0.20), rgba(0,0,0,0) 55%), radial-gradient(circle at 70% 30%, rgba(80,200,255,0.12), rgba(0,0,0,0) 50%), radial-gradient(circle at 50% 80%, rgba(255,255,255,0.06), rgba(0,0,0,0) 60%)",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </>
  );
}
