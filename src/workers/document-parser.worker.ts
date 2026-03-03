// Web Worker — runs PDF parsing off the main thread
// Input:  ArrayBuffer of uploaded PDF
// Output: { text: string, pageCount: number, tokenEstimate: number }
// Wired in Phase 6 (performance pass)

self.onmessage = () => {
  // placeholder — implemented in Phase 6
  self.postMessage({ status: "not implemented yet" });
};
