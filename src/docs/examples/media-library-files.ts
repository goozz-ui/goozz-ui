import type { MediaItem } from "@/components/ui/media-library";

/** Sample files. The pictures, the video and the sound are made here. Use your own URLs. */
const scene = (sky: string, hill: string, sunX: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><path fill="${sky}" d="M0 0h800v600H0z"/><circle fill="#ffd95e" cx="${sunX}" cy="170" r="70"/><path fill="${hill}" d="M0 390q200-150 420-10t380-40v260H0z"/></svg>`)}`;

const VIDEO = "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAJ8EU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHYTbuMU6uEElTDZ1OsggEeTbuMU6uEHFO7a1OsggJm7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsirXsYMPQkBNgI1MYXZmNjAuMTYuMTAwV0GNTGF2ZjYwLjE2LjEwMESJiECPQAAAAAAAFlSua8GuAQAAAAAAADjXgQFzxYgcidw9Jly8ypyBACK1nIN1bmSIgQCGhVZfVlA4g4EBI+ODhAvrwgDgibCBoLqBWpqBAhJUw2f8c3OgY8CAZ8iaRaOHRU5DT0RFUkSHjUxhdmY2MC4xNi4xMDBzc9ZjwItjxYgcidw9Jly8ymfIoUWjh0VOQ09ERVJEh5RMYXZjNjAuMzEuMTAyIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDEuMDAwMDAwMDAwAB9DtnVAweeBAKPUgQAAgDAGAJ0BKqAAWgAARwiFhYiFhIgCAgJ1qgP4A/gCBsqT4Iaqk13EOqpNdxDqqTXcQ6qk13EOqpNdxBgA/vCl1/93mwBhL/i9/+vRB4g36mgAo5iBAMgAEQIAARAQABgAGFgv9AAIgIEAAACjmIEBkAARAgABEBAAGAAYWC/0AAiAgQAAAKOYgQJYABECAAEQEAAYABhYL/QACICBAAAAo5iBAyAAEQIAARAQABgAGFgv9AAIgIEAAAAcU7trkbuPs4EAt4r3gQHxggGf8IED";

/** A second of a quiet tone, as a WAV file. */
function tone() {
  const rate = 8000, bytes = new Uint8Array(44 + rate), view = new DataView(bytes.buffer);
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + rate, true); text(8, "WAVEfmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate, true); view.setUint16(32, 1, true); view.setUint16(34, 8, true); text(36, "data"); view.setUint32(40, rate, true);
  for (let i = 0; i < rate; i++) bytes[44 + i] = 128 + 20 * Math.sin((i * 2 * Math.PI * 440) / rate);
  return `data:audio/wav;base64,${btoa(String.fromCharCode(...bytes))}`;
}

const picture = (id: string, name: string, uploadedAt: string, sky: string, hill: string, sunX: number, more?: Partial<MediaItem>): MediaItem =>
  ({ id, name, type: "image/svg+xml", src: scene(sky, hill, sunX), size: 420, width: 800, height: 600, uploadedAt, ...more });

/** Enough older pictures for three pages. */
const OLDER: MediaItem[] = ["field", "hill", "river", "orchard", "market", "bridge"].flatMap((place, i) =>
  ["dawn", "noon", "evening"].map((time, j) =>
    picture(`${place}-${time}`, `${place}-${time}.svg`, `2026-09-${String(28 - i * 3 - j).padStart(2, "0")}T12:00:00`,
      ["#cfe8d8", "#9fd4f5", "#f7b58a"][j], ["#6fb357", "#d9a441", "#3f8f7a", "#7a5c8e", "#c4673c", "#24574a"][i], 140 + j * 240)));

export const FILES: MediaItem[] = [
  picture("terraces", "rice-terraces.svg", "2026-12-18T09:00:00", "#9fd4f5", "#6fb357", 610, { title: "Rice terraces at noon", alt: "Green terraces under a blue sky", caption: "The north side, a week before harvest." }),
  picture("dusk", "dusk.svg", "2026-12-15T18:20:00", "#f7b58a", "#7a5c8e", 200, { alt: "Purple hills at sunset" }),
  picture("pond", "pond-morning.svg", "2026-12-09T06:30:00", "#cfe8d8", "#3f8f7a", 420),
  { id: "plan", name: "harvest-plan.pdf", type: "application/pdf", src: "/media/harvest-plan.pdf", size: 182_000, uploadedAt: "2026-12-07T11:00:00", title: "Harvest plan" },
  { id: "clip", name: "field-walk.webm", type: "video/webm", src: VIDEO, size: 2_400_000, width: 160, height: 90, uploadedAt: "2026-12-02T15:00:00" },
  picture("night", "barn-at-night.svg", "2026-11-28T21:00:00", "#2f3b66", "#1d2440", 660),
  picture("wheat", "wheat-field.svg", "2026-11-19T12:00:00", "#bfe3ff", "#d9a441", 140, { title: "Cánh đồng lúa mì" }),
  { id: "song", name: "ducks-at-dawn.wav", type: "audio/wav", src: tone(), size: 8_044, uploadedAt: "2026-11-11T05:45:00" },
  { id: "notes", name: "seed-order.txt", type: "text/plain", src: "/media/seed-order.txt", size: 2_100, uploadedAt: "2026-11-04T08:00:00" },
  picture("snow", "first-frost.svg", "2026-10-30T07:00:00", "#dfe9f3", "#aab9cc", 300),
  picture("clay", "clay-road.svg", "2026-10-21T16:00:00", "#ffe3b3", "#c4673c", 520),
  picture("forest", "pine-forest.svg", "2026-10-08T10:00:00", "#a8dcd1", "#24574a", 120),
  ...OLDER,
];
