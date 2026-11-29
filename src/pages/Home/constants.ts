export const NAVBAR_THRESHOLD = 0.75;
export const SNAP_POINTS_VH = [
  0, 300, 450, 580, 650, 790, 930, 1015, 1100, 1150, 1200, 1270, 1650
] as const;
// Urutan nilai SNAP_POINTS_VH
// 1. Hero, 2. Name & title, 3. Image, 4. Card Left, 5. Card Right, 6. What I've Done Text, 7. Project 1, 8. Project 2, 9. Project 3, 10. Project 4, 11. Project 5, 12. Project 6, 13. Contact
export const SNAP_DURATION_MS = 750;
export const HOME_LOADED_KEY = "home-loaded";

export const clamp = (min: number, val: number, max: number): number =>
  Math.max(min, Math.min(max, val));
