/**
 * The Beez runtime: small helpers that give Beez its own semantics on top of
 * JavaScript (no silent type conversion, friendly errors, `none`, printing).
 * Only the helpers a program uses are copied into its output, as methods of
 * a `$beez` object. Beez names can't contain `$`, so this never clashes.
 */
interface Helper {
  code: string;
  deps: string[];
}

const H: Record<string, Helper> = {
  err: {
    deps: [],
    code: `err(code, params, message) {
    const e = new Error(message);
    e.name = "BeezError";
    e.beezCode = code;
    e.beezParams = params;
    return e;
  }`,
  },
  type: {
    deps: [],
    code: `type(v) {
    if (v === null || v === undefined) return "none";
    if (Array.isArray(v)) return "list";
    const t = typeof v;
    if (t === "boolean") return "bool";
    if (t === "object") return "object";
    return t;
  }`,
  },
  repr: {
    deps: ["str"],
    code: `repr(v, depth) {
    return typeof v === "string" ? JSON.stringify(v) : $beez.str(v, depth);
  }`,
  },
  str: {
    deps: ["repr"],
    code: `str(v, depth = 0) {
    if (v === null || v === undefined) return "none";
    if (typeof v === "string") return v;
    if (depth > 8) return "...";
    if (Array.isArray(v)) return "[" + v.map((x) => $beez.repr(x, depth + 1)).join(", ") + "]";
    if (typeof v === "function") return "<fn " + (v.name || "anonymous") + ">";
    if (v instanceof Error) return v.message;
    if (typeof v === "object" && Object.getPrototypeOf(v) !== Object.prototype && Object.getPrototypeOf(v) !== null && typeof v.toString === "function" && v.toString !== Object.prototype.toString) return v.toString();
    if (typeof v === "object") {
      const keys = Object.keys(v);
      if (keys.length === 0) return "{}";
      return "{ " + keys.map((k) => k + ": " + $beez.repr(v[k], depth + 1)).join(", ") + " }";
    }
    return String(v);
  }`,
  },
  print: {
    deps: ["str"],
    code: `print(...values) {
    const text = values.map((v) => $beez.str(v)).join(" ");
    (globalThis.__beezPrint || console.log)(text);
  }`,
  },
  add: {
    deps: ["type", "err"],
    code: `add(a, b) {
    const ta = $beez.type(a), tb = $beez.type(b);
    if ((ta === "number" && tb === "number") || (ta === "string" && tb === "string")) return a + b;
    if (ta === "list" && tb === "list") return a.concat(b);
    throw $beez.err("R001", { a: ta, b: tb }, "Can't add " + ta + " and " + tb + ".");
  }`,
  },
  nums: {
    deps: ["type", "err"],
    code: `nums(op, a, b) {
    const ta = $beez.type(a), tb = $beez.type(b);
    if (ta !== "number" || tb !== "number") throw $beez.err("R002", { op, a: ta, b: tb }, "Can't use '" + op + "' with " + ta + " and " + tb + ".");
  }`,
  },
  sub: { deps: ["nums"], code: `sub(a, b) {\n    $beez.nums("-", a, b);\n    return a - b;\n  }` },
  mul: { deps: ["nums"], code: `mul(a, b) {\n    $beez.nums("*", a, b);\n    return a * b;\n  }` },
  div: {
    deps: ["nums", "err"],
    code: `div(a, b) {
    $beez.nums("/", a, b);
    if (b === 0) throw $beez.err("R003", {}, "Can't divide by zero.");
    return a / b;
  }`,
  },
  mod: {
    deps: ["nums", "err"],
    code: `mod(a, b) {
    $beez.nums("%", a, b);
    if (b === 0) throw $beez.err("R003", {}, "Can't divide by zero.");
    return a % b;
  }`,
  },
  neg: {
    deps: ["type", "err"],
    code: `neg(a) {
    if (typeof a !== "number") throw $beez.err("R002", { op: "-", a: $beez.type(a), b: "" }, "Can't use '-' with " + $beez.type(a) + ".");
    return -a;
  }`,
  },
  compare: {
    deps: ["type", "err"],
    code: `compare(op, a, b) {
    const ta = $beez.type(a), tb = $beez.type(b);
    if (!((ta === "number" && tb === "number") || (ta === "string" && tb === "string"))) {
      throw $beez.err("R007", { op, a: ta, b: tb }, "Can't compare " + ta + " with " + tb + " using '" + op + "'.");
    }
    return op === "<" ? a < b : op === "<=" ? a <= b : op === ">" ? a > b : a >= b;
  }`,
  },
  lt: { deps: ["compare"], code: `lt(a, b) {\n    return $beez.compare("<", a, b);\n  }` },
  le: { deps: ["compare"], code: `le(a, b) {\n    return $beez.compare("<=", a, b);\n  }` },
  gt: { deps: ["compare"], code: `gt(a, b) {\n    return $beez.compare(">", a, b);\n  }` },
  ge: { deps: ["compare"], code: `ge(a, b) {\n    return $beez.compare(">=", a, b);\n  }` },
  range: {
    deps: ["err"],
    code: `range(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) throw $beez.err("R013", {}, "A range needs two whole numbers, like 1..10.");
    const out = [];
    if (a <= b) for (let i = a; i <= b; i++) out.push(i);
    else for (let i = a; i >= b; i--) out.push(i);
    return out;
  }`,
  },
  position: {
    deps: ["type", "err"],
    code: `position(obj, i) {
    if (!Number.isInteger(i)) throw $beez.err("R005", { type: $beez.type(i) }, "List positions must be whole numbers, not " + $beez.type(i) + ".");
    const j = i < 0 ? obj.length + i : i;
    if (j < 0 || j >= obj.length) throw $beez.err("R004", { index: i, length: obj.length }, "Position " + i + " is outside the list (it has " + obj.length + " items).");
    return j;
  }`,
  },
  index: {
    deps: ["type", "err", "position"],
    code: `index(obj, i) {
    const t = $beez.type(obj);
    if (t === "list" || t === "string") return obj[$beez.position(obj, i)];
    if (t === "object") {
      const v = obj[i];
      return v === undefined ? null : v;
    }
    throw $beez.err("R006", { type: t }, "Can't use [ ] on " + t + ".");
  }`,
  },
  setIndex: {
    deps: ["type", "err", "position"],
    code: `setIndex(obj, i, value) {
    const t = $beez.type(obj);
    if (t === "list") obj[$beez.position(obj, i)] = value;
    else if (t === "object") obj[i] = value;
    else throw $beez.err("R006", { type: t }, "Can't use [ ] on " + t + ".");
    return value;
  }`,
  },
  len: {
    deps: ["type", "err"],
    code: `len(v) {
    const t = $beez.type(v);
    if (t === "string" || t === "list") return v.length;
    if (t === "object") return Object.keys(v).length;
    throw $beez.err("R015", { type: t }, "len() doesn't work on " + t + ".");
  }`,
  },
  num: {
    deps: ["repr", "err"],
    code: `num(v) {
    if (typeof v === "number") return v;
    if (typeof v === "string" && v.trim() !== "") {
      const n = Number(v.trim().replace(/_/g, ""));
      if (!Number.isNaN(n)) return n;
    }
    throw $beez.err("R014", { value: $beez.repr(v) }, "Can't turn " + $beez.repr(v) + " into a number.");
  }`,
  },
};

/** Builtins whose runtime helper has the same name. */
export const BUILTIN_HELPERS = new Set(["print", "len", "str", "num", "type"]);

export function runtimeSource(used: Iterable<string>): string {
  const all = new Set<string>();
  const visit = (name: string) => {
    if (all.has(name)) return;
    all.add(name);
    H[name].deps.forEach(visit);
  };
  for (const u of used) visit(u);
  const order = Object.keys(H).filter((k) => all.has(k));
  return `const $beez = {\n${order.map((k) => "  " + H[k].code).join(",\n")},\n};`;
}
