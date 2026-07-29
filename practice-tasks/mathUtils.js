// ============================================
// Topic 6: JavaScript Modules — mathUtils.js
// A separate file whose functions can be exported and imported elsewhere.
// ============================================

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export const multiply = (a, b) => a * b;

// Default export — only one allowed per file
export default function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}
