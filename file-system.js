const fs = require("fs");

// Créer le fichier welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// Lire le fichier welcome.txt
const data = fs.readFileSync("welcome.txt", "utf8");

console.log(data);