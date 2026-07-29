// ============================================
// Topic 6: JavaScript Modules — 6_modulesMain.js
// Demonstrates importing named exports + a default export from mathUtils.js
//
// NOTE: To run this with Node.js, either:
//   1) rename this file's project "type": "module" in package.json, OR
//   2) rename the file extension to .mjs
// ============================================

import divide, { add, subtract, multiply } from "./mathUtils.js";

console.log("Add:", add(10, 5));
console.log("Subtract:", subtract(10, 5));
console.log("Multiply:", multiply(10, 5));
console.log("Divide:", divide(10, 5));
