f = require("fs");
n = f.readdirSync("/input")[0];
l = f.readFileSync("/input/" + n, "utf8").split("\n");
f.mkdirSync("/output", { recursive: true });
f.writeFileSync(
  "/output/" + n.slice(0, -3) + ".out",
  l
    .slice(1, +l[0] + 1)
    .map((s) => s.replace(/(.)\1*/g, (m) => m.length + m[0]))
    .join("\n") + "\n",
);
