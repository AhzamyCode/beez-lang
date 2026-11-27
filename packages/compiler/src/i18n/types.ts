export type Params = Record<string, string | number>;

export type Text = string | ((p: Params) => string);

export interface MessageDef {
  /** One short sentence: what went wrong. */
  title: Text;
  /** How to fix it. */
  hint?: Text;
  /** Longer explanation shown by `beez explain <code>`. */
  explain?: string;
}

export interface Catalog {
  labels: {
    error: string;
    runtimeError: string;
    hint: string;
    learnMore: string;
    noExplanation: string;
  };
  /** Words that can be used as message parameters, written as "@key". */
  words: Record<string, string>;
  messages: Record<string, MessageDef>;
}
