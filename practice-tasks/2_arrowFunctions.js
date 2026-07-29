// ============================================
// Topic 2: Arrow Functions (=>)
// ============================================

// --- Normal function ---
function add(x, y) {
  return x + y;
}

// --- Converted to arrow function ---
const addArrow = (x, y) => x + y; // implicit return, no {} or "return" needed

console.log("Normal function:", add(2, 3));
console.log("Arrow function:", addArrow(2, 3));

// --- Normal function ---
function square(n) {
  return n * n;
}

// --- Converted to arrow function ---
const squareArrow = (n) => n * n;

console.log("Square (normal):", square(4));
console.log("Square (arrow):", squareArrow(4));

// --- Normal function with multiple statements ---
function greetUser(name) {
  const greeting = `Hello, ${name}!`;
  return greeting;
}

// --- Converted to arrow function (needs {} + return since it has 2 lines) ---
const greetUserArrow = (name) => {
  const greeting = `Hello, ${name}!`;
  return greeting;
};

console.log(greetUserArrow("Mahak"));

// --- Arrow function with no parameters ---
const sayHi = () => "Hi there!";
console.log(sayHi());
