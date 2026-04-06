console.log("Start");

setTimeout(() => console.log("Macrotask 1"), 0);

Promise.resolve().then(() => {
    console.log("Microtask 1");

    Promise.resolve().then(() => {
        console.log("Microtask 1.1 (nested)");
    });
});

Promise.resolve().then(() => console.log("Microtask 2"));

setTimeout(() => console.log("Macrotask 2"), 0);

console.log("End");

/**
 * Key Insight:
 * Microtask queue is fully drained before moving to macrotasks
 */