# Node.js Async Runtime Analysis

A deep dive into Node.js execution model, focusing on how the event loop, microtasks, and macrotasks interact in real-world scenarios.

---

## 🚀 Objective

This repository explores:

- Event Loop internals
- Call Stack behavior
- Microtask vs Macrotask execution
- Blocking vs Non-blocking I/O
- Execution order in async JavaScript

---

## 🧠 Key Concepts Covered

### 1. Event Loop

Node.js uses an event-driven, non-blocking architecture.

Execution flow:

1. Synchronous code executes (Call Stack)
2. Microtasks are processed (Promises, async/await)
3. Macrotasks are processed (setTimeout, setInterval, I/O)

---

### 2. Microtasks vs Macrotasks

| Type        | Examples                | Priority |
|------------|------------------------|---------|
| Microtasks | Promise.then, await    | High    |
| Macrotasks | setTimeout, setInterval| Low     |

👉 Microtasks are always executed before macrotasks.

---

### 3. Blocking vs Non-Blocking

- Blocking operations halt the event loop
- Non-blocking operations delegate work and continue execution

---

## 📁 Project Structure
