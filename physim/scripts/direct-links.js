// GitHub Pages solo entrega archivos que existen. Este script copia index.html
// con el nombre de cada simulación para que su enlace directo abra bien.
const fs = require("fs");
const path = require("path");

const build = path.join(__dirname, "..", "build");
const data = require("../src/data/data.json");
const index = path.join(build, "index.html");

fs.copyFileSync(index, path.join(build, "404.html"));
const names = Object.values(data).map((sim) => sim.path.split("/").pop());
names.forEach((name) => {
  if (!/^\w+$/.test(name)) throw new Error("Ruta no válida: " + name);
  fs.copyFileSync(index, path.join(build, name + ".html"));
});
console.log("Enlaces directos: " + names.length);
