import { create } from "zustand";

export const useGameStore = create((set, get) => ({
  mode: "overworld", // overworld | about | skills | contact | pokedex
  nearby: null, // "lab" | "gym" | "mart" | "center" | null
  setNearby: (nearby) => set({ nearby }),
  enterNearby: () => {
    const { nearby } = get();
    if (!nearby) return;
    const map = { lab: "about", gym: "pokedex", mart: "skills", center: "contact" };
    set({ mode: map[nearby] ?? "overworld" });
  },
  exitToOverworld: () => set({ mode: "overworld" }),
}));
