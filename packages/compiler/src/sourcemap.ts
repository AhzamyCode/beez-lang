const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function vlq(value: number): string {
  let v = value < 0 ? (-value << 1) | 1 : value << 1;
  let out = "";
  do {
    let digit = v & 31;
    v >>>= 5;
    if (v > 0) digit |= 32;
    out += B64[digit];
  } while (v > 0);
  return out;
}

export interface SourcePos {
  line: number;
  col: number;
}

/**
 * Builds a Source Map v3 with one mapping per generated line.
 * `lineMap[i]` is the Beez position for generated line i + 1.
 */
export function buildSourceMap(lineMap: (SourcePos | null)[], file: string, sourceName: string, sourceContent: string): string {
  let prevLine = 0;
  let prevCol = 0;
  const lines = lineMap.map((pos) => {
    if (!pos) return "";
    const seg = vlq(0) + vlq(0) + vlq(pos.line - 1 - prevLine) + vlq(pos.col - 1 - prevCol);
    prevLine = pos.line - 1;
    prevCol = pos.col - 1;
    return seg;
  });
  return JSON.stringify({
    version: 3,
    file,
    sources: [sourceName],
    sourcesContent: [sourceContent],
    names: [],
    mappings: lines.join(";"),
  });
}
