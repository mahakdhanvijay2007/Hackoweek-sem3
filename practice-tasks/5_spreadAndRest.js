// ============================================
// Topic 5: Spread and Rest Operators
// ============================================

// --- Spread: expands an array/object into individual elements ---
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const combined = [...nums1, ...nums2]; // merge two arrays
console.log("Combined array:", combined);

const studentBase = { name: "Aarav", course: "CSE" };
const studentFull = { ...studentBase, year: 2, section: "E" }; // merge/extend object
console.log("Merged object:", studentFull);

// Copying an array without mutating the original
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log("Original:", original, "Copy:", copy);

// Spread while calling a function
function sum3(a, b, c) {
  return a + b + c;
}
const values = [10, 20, 30];
console.log("Sum using spread:", sum3(...values));

// --- Rest: collects multiple arguments into a single array ---
function sumAll(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log("Sum of many numbers:", sumAll(1, 2, 3, 4, 5));

// Rest in destructuring
const [topStudent, ...restStudents] = ["Aarav", "Neha", "Kiran", "Om"];
console.log("Top:", topStudent, "Rest:", restStudents);

const { name, ...otherDetails } = studentFull;
console.log("Name:", name, "Other details:", otherDetails);
