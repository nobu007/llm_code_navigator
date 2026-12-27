// @/types/styles.d.ts
// Owns ambient declarations for stylesheet imports, not runtime styles or component APIs.
// Keep separate from types.ts because these declarations affect module resolution rather than app data shapes.
// Revisit if TypeScript or Next.js supplies native declarations for CSS module imports.
declare module "*.css";
