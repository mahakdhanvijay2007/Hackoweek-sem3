// ============================================
// Topic 3: Template Literals
// ============================================

// --- Practice Task: Use backticks instead of quotes ---
const name = "Mahak";
const oldWay = "Hello, " + name + "!";       // string concatenation (old way)
const newWay = `Hello, ${name}!`;            // template literal (new way)

console.log(oldWay);
console.log(newWay);

// --- Practice Task: Insert variables using ${} ---
const subject = "JavaScript";
const week = 5;

console.log(`Week ${week} is all about ${subject} concepts.`);

// --- Multi-line strings become easy with template literals ---
const multiLine = `This is line one.
This is line two.
This is line three.`;
console.log(multiLine);

// --- Expressions can be evaluated inside ${} too ---
const priceA = 100;
const priceB = 150;
console.log(`Total price: ${priceA + priceB}`);

// --- Practical example: building a student report line ---
const studentName = "Aditi";
const marks = 88;
console.log(`${studentName} scored ${marks} marks and ${marks >= 40 ? "passed" : "failed"}.`);
