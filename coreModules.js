

// const myFile = require('fs').writeFileSync;
// console.log("Node JS core Modules Tutorial");
// myFile.writeFileSync("coreModules.txt","Node JS core Modules Tutorial")

const fs = require("fs");


fs.writeFileSync("example.txt", "Hello World!");
console.log("File created successfully!");
