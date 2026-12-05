const LOCAL_HOST = /^(localhost|127\.\d+\.\d+\.\d+|\[::1\]|0\.0\.0\.0|host\.docker\.internal|[^/:]+\.(local|localhost|test))(:\d+)?(\/|$)/i;

/**
 * Accept what people type ("localhost:3000", "staging.example.com") and return a full URL:
 * local addresses get http://, everything else https://. Text with a scheme is left alone.
 */
export function normalizeBaseUrl(input: string): string {
  const text = input.trim();
  if (!text || /^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return text;
  return `${LOCAL_HOST.test(text) ? "http" : "https"}://${text}`;
}
