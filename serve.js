import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { files } from "./build.js";
const headers = Object.fromEntries(
  readFileSync("dist/_headers", "utf8")
    .trim()
    .split(/\r?\n\r?\n/)[0]
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.trim().split(": ")),
);
const types = {
  json: "application/json",
  bin: "application/octet-stream",
  wasm: "application/wasm",
  mjs: "text/javascript",
  txt: "text/plain",
  js: "text/javascript",
  html: "text/html",
  css: "text/css",
  svg: "image/svg+xml",
};
export function serve() {
  return createServer((req, res) => {
    const file = req.url === "/" ? "index.html" : req.url.slice(1);
    if (!files.includes(file) || file === "_headers")
      return res.writeHead(404).end();
    res.writeHead(200, {
      ...headers,
      ...(file === "worker.js"
        ? {
            "Content-Security-Policy": readFileSync("dist/_headers", "utf8")
              .trim()
              .split("Content-Security-Policy: ")
              .at(-1),
          }
        : {}),
      "Content-Type": types[file.split(".").pop()],
    });
    res.end(readFileSync("dist/" + file));
  }).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
}
if (process.argv[1]?.endsWith("serve.js")) serve();
