import fs from "node:fs";
const [name] = fs.readdirSync("/input");
const rows = fs.readFileSync("/input/" + name, "utf8").split("\n");
if (!rows.at(-1)) rows.pop();
fs.writeFileSync(
  "/output/" + name.replace(".in", ".out"),
  rows.map((line) => [...line].reverse().join("") + "\n").join(""),
);
