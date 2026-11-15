/**
 * The tabs that are always open.
 *
 * Deliberately short: the strip shares its width with the theme toggles and the
 * new-tab button, and once it overflows the browser-chrome illusion turns into
 * a scrollbar. Anything that is a detour rather than a destination lives in
 * TabStrip's `sessionTabs` instead — it appears once you find it.
 */
// /work is deliberately not here. Every other page on this site shows
// something; that one asks for something, and in the strip between
// too-many-tabs and notes.md the metaphor rejects it — it is not a tab I have
// open, it is a service I am offering. It lives on /incognito and is linked
// from about:me, where someone has already decided to get in touch.
export const tabs = [
  { label: "too-many-tabs", to: "/" },
  { label: "notes.md", to: "/notes" },
  // Always open: it is the shopfront for whatever is in progress, not a detour.
  { label: "localhost:5173", to: "/localhost" },
  { label: "about:me", to: "/about" },
] as const;
