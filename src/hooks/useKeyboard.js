import { useEffect, useRef } from "react";

export function useKeyboard() {
  const keys = useRef({
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false,
    e: false, Escape: false,
  });

  useEffect(() => {
    const down = (ev) => { if (ev.key in keys.current) keys.current[ev.key] = true; };
    const up = (ev) => { if (ev.key in keys.current) keys.current[ev.key] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return keys;
}
