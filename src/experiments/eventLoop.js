/**
 * Event Loop Deep Dive
 * Demonstrates execution order between:
 * - Synchronous code
 * - Microtasks (Promises)
 * - Macrotasks (Timers)
 */

console.log("1️⃣ Start Execution");

// Macrotask (Callback Queue)
setTimeout(() => {
    console.log("5️⃣ setTimeout (Macrotask)");
}, 0);

// Microtask (Microtask Queue)
Promise.resolve().then(() => {
    console.log("3️⃣ Promise 1 (Microtask)");
});

// Nested microtask
Promise.resolve().then(() => {
    console.log("4️⃣ Promise 2 (Microtask)");
});

// Blocking simulation
for (let i = 0; i < 1e7; i++) { } // simulate CPU work

console.log("2️⃣ End Execution");

/**
 * Expected Output:
 * 1️⃣ Start Execution
 * 2️⃣ End Execution
 * 3️⃣ Promise 1 (Microtask)
 * 4️⃣ Promise 2 (Microtask)
 * 5️⃣ setTimeout (Macrotask)
 */