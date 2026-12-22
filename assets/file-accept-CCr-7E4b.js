var e=`export type FileRejection = { file: File; reason: "type" | "size" | "count" };

/** True when the file fits an \`accept\` list as a file input reads it: ".csv", "image/*", "application/pdf". */
export function fileMatches(file: Pick<File, "name" | "type">, accept?: string) {
  const kinds = (accept ?? "").split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
  if (!kinds.length) return true;
  const name = file.name.toLowerCase(), type = file.type.toLowerCase();
  return kinds.some((k) => (k.startsWith(".") ? name.endsWith(k) : k.endsWith("/*") ? type.startsWith(k.slice(0, -1)) : type === k));
}

/** The files to keep and the ones to turn away. A drop does not go through the browser's own \`accept\` and \`multiple\`. */
export function sortFiles(files: readonly File[], { accept, maxSize = Infinity, multiple = false }: { accept?: string; maxSize?: number; multiple?: boolean }) {
  const kept: File[] = [];
  const rejected: FileRejection[] = [];
  for (const file of files) {
    const reason = !fileMatches(file, accept) ? "type" : file.size > maxSize ? "size" : !multiple && kept.length ? "count" : null;
    if (reason) rejected.push({ file, reason });
    else kept.push(file);
  }
  return { kept, rejected };
}

/** "1.2 MB". Steps of 1000, as systems show file sizes. */
export function formatBytes(bytes: number, locale?: string) {
  const units = ["byte", "kilobyte", "megabyte", "gigabyte"];
  const step = Math.min(units.length - 1, Math.max(0, Math.floor(Math.log10(Math.max(1, bytes)) / 3)));
  return new Intl.NumberFormat(locale, { style: "unit", unit: units[step], unitDisplay: step ? "short" : "long", maximumFractionDigits: 1 }).format(bytes / 1000 ** step);
}
`;export{e as default};