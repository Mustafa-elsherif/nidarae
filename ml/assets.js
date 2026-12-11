import { createHash } from "node:crypto";
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
export const revision = "761b726dd34fb83930e26aab4e9ac3899aa1fa78";
const hashes = {
  LICENSE: "2f07c72751aed99790b8a4869cf2311df85a860b22ded05fa22803587a48922c",
  "ThirdPartyNotices.txt":
    "143764b952fdb1a7c69ce653bfba74a7744d6a8a573bfb73e235fba356c83de3",
  "model_quantized.onnx":
    "f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193",
  "tokenizer.json":
    "0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39",
  "tokenizer_config.json":
    "a1d6bc8734a6f635dc158508bef000f8e2e5a759c7d92f984b2c86e5ff53425b",
};
export async function assets(download = false) {
  mkdirSync("model", { recursive: true });
  for (const [name, hash] of Object.entries(hashes)) {
    const path = "model/" + name;
    const valid = (data) =>
      createHash("sha256").update(data).digest("hex") === hash;
    if (existsSync(path) && valid(readFileSync(path))) continue;
    if (!download)
      throw Error("Missing or invalid " + name + ". Run npm run model.");
    const url = ["LICENSE", "ThirdPartyNotices.txt"].includes(name)
      ? "https://raw.githubusercontent.com/microsoft/onnxruntime/v1.31.1/" +
        name
      : "https://huggingface.co/Xenova/multilingual-e5-small/resolve/" +
        revision +
        "/" +
        (name.endsWith(".onnx") ? "onnx/" : "") +
        name;
    const response = await fetch(url, { signal: AbortSignal.timeout(300000) });
    const data = Buffer.from(await response.arrayBuffer());
    if (!response.ok || !valid(data)) throw Error("Could not verify " + name);
    writeFileSync(path, data);
  }
}
if (process.argv.includes("--download")) await assets(true);
