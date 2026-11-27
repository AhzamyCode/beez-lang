import { test } from "node:test";
import assert from "node:assert/strict";
import { compile, lex, getMessage, locales } from "../dist/index.js";
import { en } from "../dist/i18n/en.js";
import { id } from "../dist/i18n/id.js";

const js = (src) => {
  const r = compile(src);
  assert.ok(r.ok, JSON.stringify(r.diagnostics));
  return r.js.split("\n").filter((l) => l && !l.startsWith("//")).join("\n");
};
const firstError = (src) => compile(src).diagnostics[0]?.code;

test("newlines end statements, but not inside ( ) or after an operator", () => {
  const types = (s) => lex(s).map((t) => t.type).join(" ");
  assert.equal(types("x = 1\ny = 2"), "ident op number newline ident op number newline eof");
  assert.equal(types("f(1,\n2)"), "ident op number op number op newline eof");
  assert.equal(types("x = 1 +\n2"), "ident op number op number newline eof");
});

test("numbers allow underscores", () => {
  assert.match(js("x = 1_500_000.50"), /let x = 1500000\.5;/);
});

test("variables become let on first assignment, then plain assignment", () => {
  assert.equal(js("x = 1\nx = 2"), "let x = 1;\nx = 2;");
});

test("variables first assigned in a block are declared at the top", () => {
  assert.match(js("if true {\n  y = 1\n}\nprint(y)"), /^let y;$/m);
});

test("operators with known number types stay plain JavaScript", () => {
  assert.match(js("x = 1 + 2 * 3"), /let x = 1 \+ 2 \* 3;/);
  assert.match(js("a = 1\nb = a + 1"), /\$beez\.add\(a, 1\)/);
});

test("== compiles to === and logic words to symbols", () => {
  assert.match(js('a = 1\nok = a == 1 and not (a != 2) or false'), /a === 1 && !\(a !== 2\) \|\| false/);
});

test("none becomes null", () => {
  assert.match(js("x = none"), /let x = null;/);
});

test("literal ranges become a counting loop", () => {
  assert.match(js("for i in 1..3 {\n  print(i)\n}"), /for \(let i = 1; i <= 3; i\+\+\)/);
});

test("string interpolation becomes a template literal", () => {
  assert.match(js('n = "a"\nprint("Hi {n}!")'), /`Hi \$\{\$beez\.str\(n\)\}!`/);
});

test("JavaScript reserved words are renamed", () => {
  assert.match(js('class = 1\nprint(class)'), /let class\$ = 1;/);
});

test("imports pass through, .bz becomes .js", () => {
  assert.match(js('import express from "express"\nimport { greet } from "./util.bz"\nprint(express, greet)'),
    /import express from "express";\nimport \{ greet \} from "\.\/util\.js";/);
});

test("rejected syntax gets friendly error codes", () => {
  assert.equal(firstError("a = 1;"), "E003");
  assert.equal(firstError("a = true && false"), "E004");
  assert.equal(firstError("a = true || false"), "E005");
  assert.equal(firstError("a = !true"), "E006");
  assert.equal(firstError("a = 1 === 1"), "E007");
  assert.equal(firstError("a = 1\na++"), "E014");
  assert.equal(firstError("var a = 1"), "E025");
  assert.equal(firstError("function f() {}"), "E026");
  assert.equal(firstError("x = undefined"), "E051");
  assert.equal(firstError("x = True"), "E052");
  assert.equal(firstError("# comment"), "E013");
});

test("error positions point at the problem", () => {
  const d = compile("x = 1\nprint(y)").diagnostics[0];
  assert.deepEqual(d.loc, { line: 2, col: 7, length: 1 });
});

test("did you mean ...?", () => {
  const d = compile('total = 1\nprint(totl)').diagnostics[0];
  assert.equal(d.params.suggestion, "total");
});

test("every English message has an Indonesian translation", () => {
  assert.deepEqual(Object.keys(id.messages).sort(), Object.keys(en.messages).sort());
  assert.ok(locales.includes("id"));
  assert.match(getMessage("E004", {}, "id").hint, /and/);
  const missing = Object.keys(en.messages).filter((c) => en.messages[c].explain && !id.messages[c].explain);
  assert.deepEqual(missing, [], "explain texts without an Indonesian translation");
});

test("line map points generated lines back to Beez lines", () => {
  const r = compile('x = 1\n\nprint(x)');
  const line = r.js.split("\n").findIndex((l) => l.includes("$beez.print(x)"));
  assert.equal(r.lineMap[line].line, 3);
  assert.equal(JSON.parse(r.sourceMap).version, 3);
});
