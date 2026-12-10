// Loads the product catalogue straight from assets/app.js so there is one source of truth.
const fs = require("fs"), path = require("path");
module.exports = function loadData(){
  const src = fs.readFileSync(path.join(__dirname, "../assets/app.js"), "utf8");
  const a = src.indexOf("const CATS = ["), b = src.indexOf("P.forEach(p => {");
  const e = src.indexOf("});", b) + 3;
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const code = src.slice(a, e) + "\nreturn {P, CATS};";
  return new Function("slug", code)(slug);
};
