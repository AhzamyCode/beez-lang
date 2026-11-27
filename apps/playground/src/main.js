import { compile, formatDiagnostic, runtimeDiagnostic } from "./compiler/index.js";

const $ = (id) => document.getElementById(id);
const codeEl = $("code");
const highlightEl = $("highlight");
const gutterEl = $("gutter");
const jsEl = $("js");
const outEl = $("output");
const statusEl = $("status");
const runBtn = $("run");
const runLabel = $("run-label");
const langEl = $("lang");
const examplesEl = $("examples");
const showRuntimeEl = $("show-runtime");

const TIME_LIMIT_MS = 5000;
const MAX_OUTPUT_LINES = 5000;

const ERRORS_DEMO = `// Beez explains its errors. Click Run to see one.
// Then fix it and run again.

name = "Budi"
age = 17

if age >= 17 && name != "" {
  print("Hello, {name}!")
}
`;

// ----------------------------------------------------------- highlighting
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const BEEZ_KW = "fn|return|if|else|for|in|while|break|continue|and|or|not|true|false|none|import|from";
const JS_KW = "function|return|if|else|for|let|const|of|while|break|continue|true|false|null|export|import|from|new|throw|typeof";

function highlighter(keywords) {
  const re = new RegExp(
    String.raw`(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"?|\x60(?:\\.|[^\x60\\])*\x60?)|(\b\d[\d_]*(?:\.\d+)?\b)|(\b(?:${keywords})\b)|([\p{L}_$][\p{L}\p{N}_$]*)(?=\s*\()`,
    "gu",
  );
  return (line) => {
    let out = "";
    let last = 0;
    for (const m of line.matchAll(re)) {
      out += escapeHtml(line.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : m[4] ? "k" : "f";
      out += `<span class="${cls}">${escapeHtml(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + escapeHtml(line.slice(last));
  };
}
const highlightBeez = highlighter(BEEZ_KW);
const highlightJs = highlighter(JS_KW);

let errorLines = new Set();

function renderEditor() {
  const lines = codeEl.value.split("\n");
  highlightEl.innerHTML =
    lines
      .map((l, i) => {
        const html = highlightBeez(l) || " ";
        return errorLines.has(i + 1) ? `<span class="err-line">${html}</span>` : html;
      })
      .join("\n") + "\n";
  gutterEl.innerHTML = lines.map((_, i) => `<div${errorLines.has(i + 1) ? ' class="err"' : ""}>${i + 1}</div>`).join("");
}

// -------------------------------------------------------------- compiling
const compileOptions = {
  file: "main.bz",
  exportFunctions: false,
  // npm packages are loaded from a CDN in the browser.
  resolveImport: (s) => (s.startsWith(".") || s.startsWith("http") ? s : `https://esm.sh/${s}`),
};

let last = null;

function liveCompile() {
  const source = codeEl.value;
  const result = compile(source, compileOptions);
  last = { source, result };
  errorLines = new Set(result.diagnostics.map((d) => d.loc?.line).filter(Boolean));
  renderEditor();
  if (result.ok) {
    statusEl.textContent = "✓ no errors";
    statusEl.className = "status ok";
    const code = showRuntimeEl.checked ? result.js : result.displayJs;
    jsEl.innerHTML = code.trimEnd().split("\n").map(highlightJs).join("\n");
  } else {
    const d = result.diagnostics[0];
    statusEl.textContent = `✗ ${d.code} on line ${d.loc?.line ?? "?"}`;
    statusEl.className = "status err";
    jsEl.innerHTML = `<span class="c">// Fix the error to see the JavaScript.</span>`;
  }
  localStorage.setItem("beez:code", source);
  return result;
}

// ---------------------------------------------------------------- output
let lineCount = 0;
function appendLine(text, cls) {
  if (lineCount++ > MAX_OUTPUT_LINES) return;
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = lineCount > MAX_OUTPUT_LINES ? "… (output cut off)\n" : text + "\n";
  outEl.appendChild(span);
  outEl.scrollTop = outEl.scrollHeight;
}

function appendDiagnostic(d, source) {
  const text = formatDiagnostic(d, source, { file: "main.bz", locale: langEl.value });
  const [first, ...rest] = text.split("\n");
  const block = document.createElement("span");
  block.className = "error-block";
  const b = document.createElement("b");
  b.textContent = first;
  block.append(b, "\n" + rest.join("\n"));
  outEl.appendChild(block);
  outEl.scrollTop = outEl.scrollHeight;
}

function clearOutput() {
  outEl.textContent = "";
  lineCount = 0;
}

// ---------------------------------------------------------------- running
let worker = null;
let timer = null;

function stop(message) {
  if (worker) worker.terminate();
  worker = null;
  clearTimeout(timer);
  runBtn.classList.remove("running");
  runLabel.textContent = "Run";
  if (message) appendLine(message, "line-info");
}

function run() {
  if (worker) {
    stop("Stopped.");
    return;
  }
  clearOutput();
  const result = liveCompile();
  const source = codeEl.value;
  if (!result.ok) {
    result.diagnostics.forEach((d) => appendDiagnostic(d, source));
    return;
  }

  worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
  runBtn.classList.add("running");
  runLabel.textContent = "Stop";
  let blobUrl = "";
  let finished = false;

  timer = setTimeout(() => {
    if (finished) return;
    appendDiagnostic({ code: "R017", params: {}, kind: "runtime" }, source);
    stop();
  }, TIME_LIMIT_MS);

  worker.onmessage = ({ data }) => {
    if (data.type === "start") blobUrl = data.url;
    else if (data.type === "out") appendLine(data.text);
    else if (data.type === "done") {
      finished = true;
      clearTimeout(timer);
      runBtn.classList.remove("running");
      runLabel.textContent = "Run";
      // Keep the worker alive briefly for timers (setTimeout) started by the program.
      const w = worker;
      worker = null;
      setTimeout(() => w.terminate(), TIME_LIMIT_MS);
    } else if (data.type === "error") {
      const d = runtimeDiagnostic(data.error, (u) => u === (data.url || blobUrl), result.lineMap);
      appendDiagnostic(d, source);
      finished = true;
      stop();
    }
  };
  worker.postMessage({ js: result.js });
}

// ------------------------------------------------------------ editor keys
function insert(text, selectStart, selectEnd) {
  codeEl.setRangeText(text, selectStart, selectEnd, "end");
  codeEl.dispatchEvent(new Event("input"));
}

codeEl.addEventListener("keydown", (e) => {
  const { selectionStart: s, selectionEnd: end, value } = codeEl;
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    run();
  } else if (e.key === "Tab" && !e.shiftKey && s === end) {
    e.preventDefault();
    insert("  ", s, end);
  } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    const lineStart = value.lastIndexOf("\n", s - 1) + 1;
    const line = value.slice(lineStart, s);
    let indent = line.match(/^\s*/)[0];
    if (/[{([]\s*$/.test(line)) indent += "  ";
    insert("\n" + indent, s, end);
  } else if (e.key === "}" && s === end) {
    const lineStart = value.lastIndexOf("\n", s - 1) + 1;
    const before = value.slice(lineStart, s);
    if (/^\s+$/.test(before) && before.length >= 2) {
      e.preventDefault();
      insert(before.slice(2) + "}", lineStart, s);
    }
  }
});

let debounce;
codeEl.addEventListener("input", () => {
  renderEditor();
  clearTimeout(debounce);
  debounce = setTimeout(liveCompile, 150);
});

// ---------------------------------------------------------- other wiring
runBtn.addEventListener("click", run);
$("clear").addEventListener("click", clearOutput);
showRuntimeEl.addEventListener("change", liveCompile);
langEl.addEventListener("change", () => {
  localStorage.setItem("beez:lang", langEl.value);
  if (last && !last.result.ok) {
    clearOutput();
    last.result.diagnostics.forEach((d) => appendDiagnostic(d, last.source));
  }
});

const toBase64Url = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromBase64Url = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));

$("share").addEventListener("click", async () => {
  const url = `${location.origin}${location.pathname}#code=${toBase64Url(codeEl.value)}`;
  history.replaceState(null, "", url);
  try {
    await navigator.clipboard.writeText(url);
    $("share").textContent = "Link copied!";
  } catch {
    $("share").textContent = "Link in address bar";
  }
  setTimeout(() => ($("share").textContent = "Share"), 2000);
});

function setCode(code) {
  codeEl.value = code;
  stop();
  clearOutput();
  liveCompile();
}

async function loadExamples() {
  const examples = [{ name: "Friendly errors (demo)", code: ERRORS_DEMO }];
  try {
    const list = await (await fetch("examples/index.json")).json();
    for (const item of list) examples.unshift({ name: item.title, file: item.file });
  } catch {
    /* examples are optional */
  }
  examplesEl.innerHTML = `<option value="">Examples…</option>` + examples.map((e, i) => `<option value="${i}">${escapeHtml(e.name)}</option>`).join("");
  examplesEl.addEventListener("change", async () => {
    const ex = examples[Number(examplesEl.value)];
    examplesEl.value = "";
    if (!ex) return;
    setCode(ex.code ?? (await (await fetch(`examples/${ex.file}`)).text()));
  });
  return examples;
}

// ------------------------------------------------------------------ start
langEl.value = localStorage.getItem("beez:lang") || (navigator.language.startsWith("id") ? "id" : "en");
const examples = await loadExamples();
const fromHash = location.hash.startsWith("#code=") ? (() => { try { return fromBase64Url(location.hash.slice(6)); } catch { return null; } })() : null;
const saved = localStorage.getItem("beez:code");
let initial = fromHash ?? saved;
if (!initial) {
  const hello = examples.find((e) => e.file === "hello.bz");
  initial = hello ? await (await fetch("examples/hello.bz")).text() : 'print("Hello, world!")\n';
}
setCode(initial);
codeEl.focus();
