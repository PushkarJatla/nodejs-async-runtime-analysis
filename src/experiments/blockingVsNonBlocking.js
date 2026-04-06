const fs = require("fs");

// Blocking
console.time("Blocking");
const data = fs.readFileSync(__filename);
console.timeEnd("Blocking");

// Non-blocking
console.time("Non-blocking");
fs.readFile(__filename, () => {
    console.timeEnd("Non-blocking");
});

console.log("Execution continues...");