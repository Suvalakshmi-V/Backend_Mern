const express = require("express");
const path = require("path");
const fs = require("fs");
const os = require("os");

const app = express();


// TASK 1 - Express Server Running

app.get("/", (req, res) => {
    res.send("Welcome to Node.js!");
});


// TASK 2 - Path Details

const pathDetails = () => {

    const fullPath = path.join("documents", "reports", "students.csv");

    console.log("Full Path:", fullPath);

    console.log("Parent Folder:", path.dirname(fullPath));

    console.log("File Name:", path.basename(fullPath));

    console.log("Extension:", path.extname(fullPath));

};


// TASK 3 - File System (CRUD)

const fileDetails = () => {

    fs.writeFileSync("student.txt", "Name: Arun");

    console.log("File Created Successfully");

    const data = fs.readFileSync("student.txt", "utf-8");

    console.log("Original Content:");
    console.log(data);

    fs.appendFileSync("student.txt", "\nCourse: MERN");

    console.log("File Updated Successfully");

    const updatedData = fs.readFileSync("student.txt", "utf-8");

    console.log("Updated Content:");
    console.log(updatedData);

    fs.unlinkSync("student.txt");

    console.log("File Deleted Successfully");

};


// TASK 4 - OS System Information

const osDetails = () => {

    console.log("Platform:", os.platform());

    console.log("Machine Name:", os.hostname());

    console.log("Home Directory:", os.homedir());

    const totalRAM = os.totalmem() / (1024 ** 3);

    console.log("Total RAM:", totalRAM.toFixed(2), "GiB");

    const freeRAM = os.freemem() / (1024 ** 3);

    console.log("Free RAM:", freeRAM.toFixed(2), "GiB");

};


// RUN ALL FUNCTIONS

pathDetails();

fileDetails();

osDetails();


// EXPRESS SERVER

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});