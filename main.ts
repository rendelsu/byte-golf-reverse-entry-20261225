import fs from "node:fs";
const [name] = fs.readdirSync("/input");
const list = fs.readFileSync("/input/" + name, "utf8").split("\n");
if (!list.at(-1)) list.pop();
fs.writeFileSync(
  "/output/" + name.replace(".in", ".out"),
  list.map((line) => [...line].reverse().join("") + "\n").join(""),
);
