# core-uuid

> A lightweight, zero-dependency, cryptographically secure UUID generator written in TypeScript.

`core-uuid` provides a fast, reliable, and modern way to generate **UUIDs (v4)** and optionally gives you access to **cryptographically secure random bytes** for other use cases. Perfect for Node.js and browser environments.

---

## Features

- 🔐 **Cryptographically secure** (uses Web Crypto API / Node `webcrypto`)  
- ⚡ **Zero dependencies** – tiny and focused  
- 🧩 **TypeScript-first** – fully typed  
- 📏 **RFC 4122 compliant** – UUID v4 standard  
- 🌍 **Cross-platform** – works in Node and browser  
- 🔧 **Advanced utilities** – access secure random bytes for custom use  

---

## Installation

```bash
npm install core-uuid
# or
yarn add core-uuid


### 1️⃣ Generate a UUID v4

```ts
import { uuidv4 } from "core-uuid";

(async () => {
  const id = await uuidv4();
  console.log(id);
  // Example output: "1757c02d-0aff-4b21-884e-0e5a0c22384d"
})();
