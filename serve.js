import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { files } from "./build.js";
const headers = Object.fromEntries(
  readFileSync("dist/_headers", "utf8")
    .trim()
    .split("\n")
    .slice(1)
    .map((line) => line.trim().split(": ")),
);
const types = {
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
      "Content-Type": types[file.split(".").pop()] + "; charset=utf-8",
    });
    res.end(readFileSync("dist/" + file));
  }).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
}
if (process.argv[1]?.endsWith("serve.js")) serve();
