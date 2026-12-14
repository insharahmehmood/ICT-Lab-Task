// ---------- Task 1 ----------
console.log("JavaScript is connected");
const statusPara = document.getElementById("status");
const changeButton = document.getElementById("changeButton");
changeButton.addEventListener("click", function () {
 statusPara.textContent = "Button clicked successfully";
});

// ---------- Task 2 ----------
const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;
console.log("Student Name:", studentName);
console.log("Marks:", marks);
marks = marks + bonusMarks;
console.log("Updated Marks:", marks);
console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);
console.log("Marks 50 or above?", marks >= 50);

// ---------- Task 3 ----------
function showGrade(m) {
 let grade;
 if (m >= 80) {
 grade = "A";
 } else if (m >= 70) {
 grade = "B";
 } else if (m >= 60) {
 grade = "C";
 } else if (m >= 50) {
 grade = "D";
 } else {
 grade = "F";
 }
 console.log("Marks: " + m + " -> Grade: " + grade);
}
showGrade(85);
showGrade(65);
showGrade(40);

// ---------- Task 4 ----------
function checkResult(marks) {
 if (marks >= 50) {
 return "PASS";
 } else {
 return "FAIL";
 }
}
console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));

// ---------- Task 5 ----------
const marksArray = [62, 75, 81, 49, 90];
console.log("First value:", marksArray[0]);
console.log("Third value:", marksArray[2]);
for (let i = 0; i < marksArray.length; i++) {
 console.log("Mark " + (i + 1) + ":", marksArray[i]);
}

// ---------- Task 6 ----------
const student = {
 name: "Muhammad Umer Mazher",
 rollNumber: "2603488",
 marks: 78
};
console.log("Name:", student.name);
console.log("Marks:", student.marks);
const jsonText = JSON.stringify(student);
console.log("JSON text:", jsonText);
const parsedStudent = JSON.parse(jsonText);
console.log("Roll Number:", parsedStudent.rollNumber);

// ---------- Task 7 ----------
const addButton = document.getElementById("addButton");
addButton.addEventListener("click", function () {
 const first = Number(document.getElementById("firstMarks").value);
 const second = Number(document.getElementById("secondMarks").value);
 const total = first + second;
 document.getElementById("total").textContent = "Total: " + total;
});
