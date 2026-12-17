// Prüft, dass die Versionsnummer genau eine Quelle hat (package.json) und angezeigt wird.
// Ausführen: npm test (reines Node, keine zusätzlichen Pakete)
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const version = JSON.parse(read("package.json")).version;

assert.strictEqual(
	JSON.parse(read("package-lock.json")).version,
	version,
	"package-lock.json widerspricht package.json"
);

delete process.env.VUE_APP_VERSION;
require("../vue.config.js");
assert.strictEqual(
	process.env.VUE_APP_VERSION,
	version,
	"vue.config.js setzt VUE_APP_VERSION nicht aus package.json"
);

const navigation = read("src/components/Navigation.vue");
assert.ok(!/>v\d/.test(navigation), "Navigation.vue enthält ein Versions-Literal");
assert.strictEqual(
	(navigation.match(/v\{\{ version \}\}/g) || []).length,
	2,
	"Navigation.vue zeigt die Version nicht in Desktop- und Mobilleiste"
);
assert.ok(navigation.includes("process.env.VUE_APP_VERSION"));

assert.ok(
	read("src/main.js").includes('"NarcoCalc v" + process.env.VUE_APP_VERSION'),
	"main.js schreibt keine Startzeile mit Version"
);

console.log("Versionstest ok: " + version);
