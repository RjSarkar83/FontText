/* Off-main-thread project JSON conversion so large multilingual outlines do not block the editor. */
self.onmessage = (event) => {
  const { id, type, text, value } = event.data || {};
  try {
    const result = type === 'parse' ? JSON.parse(text) : JSON.stringify(value);
    self.postMessage({ id, ok: true, result });
  } catch (error) {
    self.postMessage({ id, ok: false, error: String(error && error.message || error) });
  }
};
