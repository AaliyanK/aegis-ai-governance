/**
 * Minimal newline-delimited-JSON streaming helper. Deliberately not SSE:
 * SSE requires a GET-driven EventSource, and this endpoint is a POST with a
 * request body, so we stream plain chunked NDJSON over the fetch response
 * body instead. No extra dependency either way.
 */

export interface NdjsonWriter<T> {
  stream: ReadableStream<Uint8Array>;
  send: (event: T) => void;
  close: () => void;
}

export function createNdjsonStream<T>(): NdjsonWriter<T> {
  const encoder = new TextEncoder();
  let controllerRef: ReadableStreamDefaultController<Uint8Array> | null = null;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controllerRef = controller;
    },
  });

  return {
    stream,
    send(event: T) {
      controllerRef?.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
    },
    close() {
      controllerRef?.close();
    },
  };
}

/** Client-side: reads a fetch Response body as a stream of parsed NDJSON events. */
export async function* readNdjsonStream<T>(response: Response): AsyncGenerator<T> {
  if (!response.body) throw new Error("Response has no body to stream");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, newlineIndex).trim();
        buffer = buffer.slice(newlineIndex + 1);
        if (line) yield JSON.parse(line) as T;
      }
    }
    const rest = buffer.trim();
    if (rest) yield JSON.parse(rest) as T;
  } finally {
    reader.releaseLock();
  }
}
