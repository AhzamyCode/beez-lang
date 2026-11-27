import type { Catalog, Params } from "./types.js";

const plural = (n: number | string, one: string, many: string) =>
  `${n} ${Number(n) === 1 ? one : many}`;

export const en: Catalog = {
  labels: {
    error: "error",
    runtimeError: "runtime error",
    hint: "hint",
    learnMore: "learn more",
    noExplanation: "There is no longer explanation for this error yet.",
  },
  words: {
    eol: "the end of the line",
    eof: "the end of the file",
    text: "text",
    name: "a name",
    value: "a value",
    block: "a block",
  },
  messages: {
    // ---------------------------------------------------------------- lexer
    E001: {
      title: (p) => `I don't understand the character '${p.char}'.`,
      hint: "Remove it, or check whether it is a typo.",
    },
    E002: {
      title: "This text is missing its closing quote.",
      hint: 'Add a " at the end of the text. Text must start and end on the same line.',
      explain:
        'Text (a "string") starts with " and ends with ". If the closing quote is missing, Beez cannot tell where the text stops.\n\n  name = "Budi     // wrong\n  name = "Budi"    // right',
    },
    E003: {
      title: "Beez doesn't need ';' at the end of a line.",
      hint: "Just remove it. Each statement goes on its own line.",
      explain:
        "In JavaScript and many other languages, ';' ends a statement. In Beez, a new line ends a statement, so ';' is not needed.\n\n  x = 5;   // wrong\n  x = 5    // right",
    },
    E004: {
      title: "Beez doesn't use '&&'.",
      hint: "Use the word 'and' instead.",
      explain:
        "Beez uses words for logic so code reads like a sentence.\n\n  if age > 12 && age < 20 { }    // wrong\n  if age > 12 and age < 20 { }   // right\n\nWhen you move to JavaScript later, 'and' becomes '&&'.",
    },
    E005: {
      title: "Beez doesn't use '||'.",
      hint: "Use the word 'or' instead.",
      explain:
        "Beez uses words for logic.\n\n  if day == \"sat\" || day == \"sun\" { }    // wrong\n  if day == \"sat\" or day == \"sun\" { }   // right",
    },
    E006: {
      title: "Beez doesn't use '!' to mean 'not'.",
      hint: "Use the word 'not' instead, like: not ready",
      explain: "  if !ready { }     // wrong\n  if not ready { }  // right\n\nTo check that two values are different, use '!='.",
    },
    E007: {
      title: "Beez doesn't use '==='.",
      hint: "Use '==' instead. In Beez, '==' already compares values exactly.",
      explain:
        "JavaScript has both '==' and '===', which confuses many beginners. Beez only has '==', and it never converts types: 5 == \"5\" is false.",
    },
    E008: {
      title: "Beez doesn't use '!=='.",
      hint: "Use '!=' instead. In Beez, '!=' already compares values exactly.",
    },
    E009: {
      title: "Beez uses double quotes for text.",
      hint: "Write \"hello\" instead of 'hello'.",
    },
    E010: {
      title: "There is an empty {} inside this text.",
      hint: 'Put a value inside, like "Hello, {name}". To show a real brace, write \\{',
    },
    E011: {
      title: "This number is written incorrectly.",
      hint: "Digits can be grouped with underscores, like 1_500_000 or 2.75.",
    },
    E012: {
      title: "The '{' inside this text is never closed.",
      hint: "Add a '}' after the value, like \"Total: {price}\". To show a real brace, write \\{",
      explain:
        "Inside text, {...} inserts a value:\n\n  print(\"Hello, {name}!\")\n\nIf you want the brace character itself, write \\{ and \\}.",
    },
    E013: {
      title: "Comments in Beez start with //, not #.",
      hint: "Write: // this is a comment",
    },
    E014: {
      title: (p) => `Beez doesn't have '${p.op}'.`,
      hint: (p) => (p.op === "++" ? "Write x += 1 instead." : "Write x -= 1 instead."),
    },
    E015: {
      title: (p) => `Beez doesn't have '${p.op}'.`,
      hint: (p) => `Write it out in full: x = x ${p.short} value`,
    },
    E016: {
      title: (p) => `Beez doesn't use '${p.char}'.`,
      hint: "To combine conditions, use the words 'and' and 'or'.",
    },
    E017: {
      title: (p) => `'\\${p.char}' is not a known escape.`,
      hint: 'Known escapes: \\n (new line), \\t (tab), \\\\ (backslash), \\" (quote), \\{ and \\} (braces).',
    },

    // --------------------------------------------------------------- parser
    E020: {
      title: (p) => `Expected ${p.expected} but found ${p.found}.`,
    },
    E021: {
      title: "Beez uses { } for blocks, not ':'.",
      hint: (p) => `Write it like this: ${p.example}`,
      explain:
        "Python uses ':' and indentation to make blocks. Beez uses curly braces, so the start and the end of a block are easy to see.\n\n  if x > 5:      // wrong\n  if x > 5 {     // right\n    print(x)\n  }",
    },
    E022: {
      title: (p) => `Expected '{' to start the ${p.what} block, but found ${p.found}.`,
      hint: (p) => `Write it like this: ${p.example}`,
    },
    E023: {
      title: "This '{' is never closed.",
      hint: "Add a matching '}' at the end of the block.",
      explain:
        "Every '{' needs a matching '}'. Tip: when you type '{', type the '}' right away and then write the code between them.",
    },
    E024: {
      title: "You can't give a value to this.",
      hint: "The left side of '=' must be a name (total = 5), a property (user.name = \"Budi\") or a list item (items[0] = 1).",
    },
    E025: {
      title: (p) => `Beez doesn't need '${p.word}'.`,
      hint: (p) => `Just write: ${p.name} = value`,
      explain:
        "JavaScript has three ways to make a variable: let, const and var. Beez has only one: write the name, '=' and the value.\n\n  let age = 17   // wrong\n  age = 17       // right",
    },
    E026: {
      title: "Beez uses 'fn' to make a function.",
      hint: (p) => `Write: fn ${p.name}(...) { }`,
    },
    E027: {
      title: (p) => `Beez uses 'else if', not '${p.word}'.`,
      hint: "Write: } else if condition {",
    },
    E028: {
      title: "'return' can only be used inside a function.",
      hint: "Move this code into a function made with 'fn', or remove 'return'.",
    },
    E029: {
      title: (p) => `'${p.word}' can only be used inside a loop.`,
      hint: "Use it inside a 'for' or 'while' block.",
    },
    E030: {
      title: (p) => `Expected a value here, but found ${p.found}.`,
      hint: "A value is something like 5, \"text\", a variable name, a list [1, 2] or a function call.",
    },
    E031: {
      title: (p) => `This '${p.open}' is never closed.`,
      hint: (p) => `Add a '${p.close}'.`,
    },
    E032: {
      title: "To compare values, use '==' instead of '='.",
      hint: "'=' gives a value to a variable. '==' checks whether two values are equal.",
      explain: "  if age = 17 { }    // wrong: this tries to give age a new value\n  if age == 17 { }   // right: this checks the value",
    },
    E033: {
      title: (p) => `Unexpected ${p.found} here.`,
      hint: "Put each statement on its own line.",
    },
    E034: {
      title: "'import' must be at the top level of the file.",
      hint: "Move this import to the top of the file, outside of any block.",
    },
    E035: {
      title: "Beez imports are written the JavaScript way.",
      hint: 'Write: import { name } from "package"',
    },
    E036: {
      title: (p) => `UI tags like <${p.tag}> are not available yet.`,
      hint: "Tags come with beez/ui in a later version of Beez.",
    },
    E037: {
      title: "Beez 'for' loops are written differently.",
      hint: "Write: for i in 1..10 { }   or   for item in list { }",
      explain:
        "Beez loops over a range or a list. There is no counter setup like in JavaScript or C.\n\n  for i in 1..5 { print(i) }        // 1, 2, 3, 4, 5\n  for fruit in fruits { print(fruit) }",
    },
    E038: {
      title: "Comparisons can't be chained like this.",
      hint: "Write it with 'and': 1 < x and x < 10",
    },
    E039: {
      title: "Missing ',' between items.",
      hint: "Separate items with commas, like [1, 2, 3] or print(a, b).",
    },
    E040: {
      title: (p) => `Expected ':' after the key '${p.key}'.`,
      hint: 'Objects look like this: { name: "Budi", age: 17 }',
    },
    E041: {
      title: (p) => `Expected 'in' after '${p.name}'.`,
      hint: (p) => `Write: for ${p.name} in list { }`,
    },
    E042: {
      title: (p) => `The parameter '${p.name}' appears twice.`,
      hint: "Give each parameter a different name.",
    },
    E043: {
      title: "'else' must come right after the '}' of an if block.",
      hint: "Check that this 'else' belongs to an 'if'.",
    },
    E044: {
      title: "This '}' has no matching '{'.",
      hint: "There may be an extra '}'. Remove it.",
    },

    // -------------------------------------------------------------- checker
    E050: {
      title: (p) => `I don't know what '${p.name}' is.`,
      hint: (p: Params) =>
        p.suggestion
          ? `Did you mean '${p.suggestion}'?`
          : `If it is a new variable, give it a value first, like: ${p.name} = ...`,
      explain:
        "You used a name that Beez has never seen. Usually this is a typo, or the variable gets its value later in the file.\n\n  print(nmae)    // typo\n  print(name)    // right",
    },
    E051: {
      title: (p) => `Beez uses 'none' instead of '${p.word}'.`,
      hint: "Write: result = none",
      explain:
        "JavaScript has both null and undefined. Beez has only one empty value: none.",
    },
    E052: {
      title: (p) => `Beez writes '${p.word}' in lowercase: '${p.fix}'.`,
      hint: (p) => `Write: ready = ${p.fix}`,
    },
    E053: {
      title: (p) => `Beez doesn't have '${p.word}'.`,
      hint: "Pass the value you need into the function as a parameter.",
    },
    E054: {
      title: (p) => `'${p.name}' is used before it gets a value.`,
      hint: (p) => `Give '${p.name}' a value above this line.`,
    },
    E055: {
      title: (p) => `'${p.name}' is used before it gets a value in this function.`,
      hint: (p) =>
        `Because this function gives '${p.name}' a value, '${p.name}' is a new local variable here. Use a different name, or pass the outer value in as a parameter.`,
      explain:
        "Inside a function, giving a name a value makes a new local variable. It does not change the variable outside the function.\n\n  total = 0\n  fn addOne() {\n    total = total + 1   // error: local 'total' has no value yet\n  }\n\nInstead, return a new value:\n\n  fn addOne(n) {\n    return n + 1\n  }\n  total = addOne(total)",
    },
    E056: {
      title: (p) =>
        `'${p.name}' needs ${plural(p.expected, "argument", "arguments")}, but got ${p.got}.`,
      hint: (p) => `It is defined as: fn ${p.name}(${p.params})`,
    },

    // -------------------------------------------------------------- runtime
    R001: {
      title: (p) => `Can't add ${p.a} and ${p.b}.`,
      hint: (p) =>
        p.a === "string" || p.b === "string"
          ? 'To put a value inside text, use {...}: "Age: {age}"'
          : "'+' works on two numbers, two strings or two lists.",
      explain:
        "Beez never converts types behind your back. \"5\" + 1 is an error, not \"51\".\n\n  print(\"Age: \" + age)    // error if age is a number\n  print(\"Age: {age}\")     // right",
    },
    R002: {
      title: (p) => `Can't use '${p.op}' with ${p.a}${p.b ? ` and ${p.b}` : ""}.`,
      hint: "Math operators need numbers. Use num(...) to turn text into a number.",
    },
    R003: {
      title: "Can't divide by zero.",
      hint: "Check that the number on the right side is not 0.",
    },
    R004: {
      title: (p) => `Position ${p.index} is outside the list (it has ${plural(p.length, "item", "items")}).`,
      hint: (p) =>
        Number(p.length) === 0
          ? "The list is empty."
          : `Positions start at 0, so the last item is at ${Number(p.length) - 1}.`,
    },
    R005: {
      title: (p) => `List positions must be whole numbers, not ${p.type}.`,
    },
    R006: {
      title: (p) => `Can't use [ ] on ${p.type}.`,
      hint: "[ ] works on lists, strings and objects.",
    },
    R007: {
      title: (p) => `Can't compare ${p.a} with ${p.b} using '${p.op}'.`,
      hint: "'<' and '>' work on two numbers or two strings.",
    },
    R008: {
      title: (p) => (p.prop ? `Can't read '.${p.prop}' because the value is none.` : "Can't read a property of none."),
      hint: "Check that the variable has a value before using '.'",
    },
    R009: {
      title: (p) => `'${p.name}' is not a function, so it can't be called with ( ).`,
    },
    R010: {
      title: (p) => `'${p.name}' is used before it gets a value.`,
      hint: (p) => `Make sure '${p.name}' is given a value before this line runs.`,
    },
    R011: {
      title: "A function called itself too many times.",
      hint: "Check that your recursive function has a case where it stops.",
    },
    R012: {
      title: "You can only loop over a list, a string or a range.",
      hint: "Write: for item in list { }   or   for i in 1..10 { }",
    },
    R013: {
      title: "A range needs two whole numbers, like 1..10.",
    },
    R014: {
      title: (p) => `Can't turn ${p.value} into a number.`,
    },
    R015: {
      title: (p) => `len() doesn't work on ${p.type}.`,
      hint: "len() works on lists, strings and objects.",
    },
    R016: {
      title: (p) => `The package '${p.name}' is not installed.`,
      hint: (p) => `Install it with: npm install ${p.name}`,
    },
    R017: {
      title: "Your program ran for too long and was stopped.",
      hint: "Is there a loop that never ends? Check the condition of your 'while' loops.",
    },
    R999: {
      title: (p) => `${p.message}`,
    },
  },
};
