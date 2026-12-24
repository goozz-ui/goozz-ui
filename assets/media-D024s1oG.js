var e=`import { fold } from "./fold";

export type MediaKind = "image" | "video" | "audio" | "document";
export const MEDIA_KINDS: readonly MediaKind[] = ["image", "video", "audio", "document"];

type Entry = { name: string; type: string; title?: string; alt?: string; caption?: string; uploadedAt?: Date | string | number; progress?: number; error?: unknown };

export function mediaKind(type: string): MediaKind {
  const major = type.toLowerCase().split("/")[0];
  return major === "image" || major === "video" || major === "audio" ? major : "document";
}

export const isUploading = (item: Entry) => !item.error && item.progress !== undefined && item.progress < 100;
export const isReady = (item: Entry) => !item.error && !isUploading(item);

/** Milliseconds, or undefined when there is no usable date. */
export function mediaTime({ uploadedAt }: Entry) {
  const at = uploadedAt === undefined ? NaN : new Date(uploadedAt).getTime();
  return Number.isNaN(at) ? undefined : at;
}

/** "2026-12", in the reader's time zone. */
export function mediaMonth(item: Entry) {
  const at = mediaTime(item);
  if (at === undefined) return undefined;
  const date = new Date(at);
  return \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, "0")}\`;
}

/** Newest month first. */
export const mediaMonths = (items: readonly Entry[]) => [...new Set(items.map(mediaMonth).filter((m): m is string => !!m))].sort().reverse();

/** Uploading and failed first, then newest first; items without a date keep the given order, after the dated ones. */
export function sortMedia<T extends Entry>(items: readonly T[]) {
  const rank = (item: T) => (isReady(item) ? mediaTime(item) ?? -Number.MAX_VALUE : Number.MAX_VALUE);
  return [...items].sort((a, b) => (rank(a) === rank(b) ? 0 : rank(b) > rank(a) ? 1 : -1));
}

/** The query is read without case and accents, in the name, title, alternative text and caption. */
export function filterMedia<T extends Entry>(items: readonly T[], { query = "", kind, month }: { query?: string; kind?: string; month?: string }) {
  const wanted = fold(query.trim());
  return items.filter((item) =>
    (!kind || mediaKind(item.type) === kind)
    && (!month || mediaMonth(item) === month)
    && (!wanted || [item.name, item.title, item.alt, item.caption].some((text) => text && fold(text).includes(wanted))));
}

/** The page numbers to show: the first, the last, the current one and \`around\` it; null stands for those left out. */
export function pageList(current: number, total: number, around = 1) {
  const shown = Array.from({ length: total }, (_, i) => i + 1).filter((n) => n === 1 || n === total || Math.abs(n - current) <= around);
  // a gap of one page shows that page: it takes no more room than the dots
  return shown.flatMap((n, i): (number | null)[] => (i && n - shown[i - 1] > 2 ? [null, n] : i && n - shown[i - 1] === 2 ? [n - 1, n] : [n]));
}

/**
 * The absolute URL when it is safe to link to or play: http(s), blob, data: of a picture, video or sound, or a relative one.
 * Anything else (\`javascript:\` above all) gives undefined. The URL is read as the browser reads it, tabs and leading spaces included.
 */
export function safeMediaUrl(src: string, base = typeof location === "undefined" ? "https://localhost/" : location.href) {
  if (!src.trim()) return undefined;
  try {
    const url = new URL(src, base);
    return /^(https?|blob):$/.test(url.protocol) || /^data:(image|video|audio)\\//i.test(url.href) ? url.href : undefined;
  } catch {
    return undefined;
  }
}
`;export{e as default};