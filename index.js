// const express = require("express"); // express store express toobox which is used to create server and handle routing
// const path = require("path"); // path is a built-in module in node.js 
// // that helps us to work with file and directory paths. It provides utilities for working with file and directory paths, making it easier to handle file system operations in a platform-independent way.
// const app = express(); //app is server and express is function that creates server

// app.get("/", (req, res) => { // it is a router and general syntax is app.get(URL, Function(req, res) => { // req is request and res is response
//   res.send("Hello World — I am a server!"); // rs.send is used to send response to the client. 

// });
// // app.use(express.static(path.join(__dirname, "public"))); // express.static is a built-in middleware function in Express. 

// app.get("/about", (req, res) => {
//   res.send("This is the about page");
// });
// app.get("/contact", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });

// app.get("/api/time", (req, res) => {
//   res.json({ currentTime: new Date().toISOString() });
// });       

// app.listen(3000, () => console.log("Server running on http://localhost:3000"));
// Import required modules
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Import student data
const students = require("./data/students");

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("🎓 Welcome to Student Management API");
});

// About Page
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get Current Time
app.get("/api/time", (req, res) => {
  res.status(200).json({
    success: true,
    currentTime: new Date().toISOString()
  });
});


// ===========================
// STUDENT ROUTES
// ===========================

// GET ALL STUDENTS
app.get("/students", (req, res) => {
  res.status(200).json(students);
});


// GET SINGLE STUDENT
app.get("/students/:id", (req, res) => {

  const studentId = Number(req.params.id);

  const student = students.find(
    (s) => s.id === studentId
  );

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  res.status(200).json(student);

});


// SEARCH STUDENT
app.get("/search", (req, res) => {

  const name = req.query.name;

  const result = students.filter(
    (student) =>
      student.name.toLowerCase().includes(name.toLowerCase())
  );

  res.status(200).json(result);

});


// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

// Listen
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});