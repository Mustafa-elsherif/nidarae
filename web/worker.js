import * as ort from "./ort.wasm.min.mjs";
import { Tokenizer } from "./tokenizers.min.mjs";
import { createEncoder } from "./encoder.js";
import { decide } from "./retrieval.js";
async function load(name) {
  const response = await fetch("./" + name, {
    credentials: "omit",
    mode: "same-origin",
    redirect: "error",
  });
  if (!response.ok) throw Error("Asset unavailable");
  return response;
}
async function start() {
  const { size, chunks } = await (await load("manifest.json")).json();
  if (size !== 118308185 || chunks.length !== 6)
    throw Error("Unexpected model manifest");
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const [index, [name, hash]] of chunks.entries()) {
    if (name !== `e5-${index}.bin`) throw Error("Unexpected model part");
    const data = await (await load(name)).arrayBuffer();
    const actual = Array.from(
      new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
      (x) => x.toString(16).padStart(2, "0"),
    ).join("");
    if (hash !== actual) throw Error("Incomplete model");
    bytes.set(new Uint8Array(data), offset);
    offset += data.byteLength;
    postMessage({ progress: Math.floor((100 * offset) / size) });
  }
  const read = async (name) => (await load(name)).json();
  const encode = await createEncoder(
    ort,
    Tokenizer,
    await read("tokenizer.json"),
    await read("tokenizer_config.json"),
    bytes,
  );
  const model = await read("index-data.json");
  self.onmessage = async ({ data: { token, q, lang } }) => {
    try {
      const result = decide(model, await encode("query: " + q), q, lang);
      postMessage({ token, result });
    } catch {
      postMessage({ error: true });
    }
  };
  postMessage({ ready: true });
}
start().catch(() => postMessage({ error: true }));
