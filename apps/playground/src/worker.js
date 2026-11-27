// Runs one compiled Beez program in isolation, so a loop that never ends
// can be stopped by terminating the worker.
const send = (msg) => self.postMessage(msg);

const serializeError = (err) => ({
  name: err?.name,
  message: err?.message ?? String(err),
  stack: err?.stack,
  beezCode: err?.beezCode,
  beezParams: err?.beezParams,
});

let currentUrl = "";
self.addEventListener("error", (e) => {
  e.preventDefault();
  send({ type: "error", error: serializeError(e.error ?? e), url: currentUrl });
});
self.addEventListener("unhandledrejection", (e) => {
  e.preventDefault();
  send({ type: "error", error: serializeError(e.reason), url: currentUrl });
});

self.onmessage = async (event) => {
  const { js } = event.data;
  globalThis.__beezPrint = (text) => send({ type: "out", text });
  currentUrl = URL.createObjectURL(new Blob([js], { type: "text/javascript" }));
  send({ type: "start", url: currentUrl });
  try {
    await import(currentUrl);
    send({ type: "done" });
  } catch (err) {
    send({ type: "error", error: serializeError(err), url: currentUrl });
  }
};
