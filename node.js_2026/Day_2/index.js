import task from './server/task.js'

console.log("PATH MODULE")
require("./server/path");

console.log("\n FILE SYSTEM MODULE"
require("./server/fs");

console.log("\n OS MODULE")
require("./server/os");

const fs = require("fs");

// CREATE
fs.writeFileSync("student.txt", "Name: Arun");

console.log("File Created Successfully");

// READ
const data = fs.readFileSync("student.txt", "utf-8");

console.log("Original Content:");
console.log(data);

// UPDATE
fs.appendFileSync("student.txt", "\nCourse: MERN");

console.log("Data Updated Successfully");

// READ UPDATED DATA
const updatedData = fs.readFileSync("student.txt", "utf-8");

console.log("Updated Content:");
console.log(updatedData);

// DELETE
fs.unlinkSync("student.txt");

console.log("File Deleted Successfully");