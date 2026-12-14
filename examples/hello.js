import { readFile } from "node:fs/promises";

const data = await readFile(
  new URL("../package.json", import.meta.url),
  "utf8",
);
console.log(
  `你好，${JSON.parse(data).name}！当前 Node.js 版本为 ${process.version}。`,
);
