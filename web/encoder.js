export function unit(vector) {
  const norm = Math.hypot(...vector);
  if (!Number.isFinite(norm) || !norm) throw Error("Invalid embedding");
  return Array.from(vector, (x) => x / norm);
}
export async function createEncoder(ort, Tokenizer, json, config, bytes) {
  ort.env.wasm.numThreads = 1;
  const tokenizer = new Tokenizer(json, config);
  const session = await ort.InferenceSession.create(bytes, {
    executionProviders: ["wasm"],
  });
  return async (text) => {
    const { ids } = tokenizer.encode(text);
    if (ids.length > 384) throw Error("Input too long");
    const feeds = {};
    for (const name of session.inputNames) {
      const values =
        name === "input_ids"
          ? ids
          : ids.map(() => (name === "attention_mask" ? 1 : 0));
      feeds[name] = new ort.Tensor(
        "int64",
        BigInt64Array.from(values, BigInt),
        [1, ids.length],
      );
    }
    const output = await session.run(feeds);
    const states = output[session.outputNames[0]].data;
    if (states.length !== 384 * ids.length) throw Error("Unexpected E5 shape");
    const pooled = new Float64Array(384);
    for (let i = 0; i < states.length; i++) pooled[i % 384] += states[i];
    return unit(pooled);
  };
}
