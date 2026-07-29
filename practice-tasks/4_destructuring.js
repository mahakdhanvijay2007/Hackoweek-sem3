// ============================================
// Topic 4: Destructuring
// ============================================

// --- Practice Task: Extract values from an array ---
const colors = ["Red", "Green", "Blue"];
const [first, second, third] = colors;
console.log(first, second, third);

// Skipping values
const [primary, , tertiary] = colors;
console.log(`Primary: ${primary}, Tertiary: ${tertiary}`);

// --- Practice Task: Extract values from an object ---
const student = {
  id: 101,
  name: "Rohan",
  marks: 76,
  city: "Nagpur",
};

const { name, marks } = student; // pull out only what we need
console.log(`${name} scored ${marks}`);

// Renaming while destructuring
const { name: studentName, city: hometown } = student;
console.log(`${studentName} is from ${hometown}`);

// Default values if a property doesn't exist
const { grade = "Not Assigned" } = student;
console.log(`Grade: ${grade}`);

// Destructuring function parameters directly
function printStudent({ name, marks }) {
  console.log(`${name} -> ${marks} marks`);
}
printStudent(student);

// Nested destructuring
const course = {
  title: "Web Development",
  instructor: { name: "Dr. Imrana Syeda", experience: 12 },
};
const {
  instructor: { name: instructorName },
} = course;
console.log(`Instructor: ${instructorName}`);
