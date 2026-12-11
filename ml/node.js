import { readFileSync } from "node:fs";
import { Tokenizer } from "@huggingface/tokenizers";
import * as ort from "onnxruntime-web/wasm";
import { createEncoder } from "../web/encoder.js";
import { assets } from "./assets.js";
export async function encoder() {
  await assets();
  const read = (name) => readFileSync("model/" + name);
  return createEncoder(
    ort,
    Tokenizer,
    JSON.parse(read("tokenizer.json")),
    JSON.parse(read("tokenizer_config.json")),
    new Uint8Array(read("model_quantized.onnx")),
  );
}
