
// Student Class

class Student {

    #grades;
    #attendance;

    constructor(name, grades, attendance) {

        this.name = name;

        this.grades = grades;
        this.attendance = attendance;

    }

    // Protect student grades
    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("Please enter all three grades.");
        }

        for (let grade of value) {

            if (grade === "" || grade === null || grade === undefined) {
                throw new Error("Grade fields cannot be empty.");
            }

            if (!Number.isFinite(Number(grade)) || Number(grade) < 0 || Number(grade) > 100) {
                throw new Error("Grades must be between 0 and 100.");
            }

        }

        this.#grades = value.map(Number);

    }

    get grades() {
        return [...this.#grades];
    }

    // Protect attendance
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Attendance field cannot be empty.");
        }

        if (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("Attendance must be between 0 and 100.");
        }

        this.#attendance = Number(value);

    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate average
    calculateAverage() {

        let total = this.#grades.reduce((sum, grade) => sum + grade, 0);

        return total / this.#grades.length;

    }

    // Get student grade
    getGrade() {

        let average = this.calculateAverage();

        if (average >= 90) {
            return "A";
        }
        else if (average >= 80) {
            return "B";
        }
        else if (average >= 70) {
            return "C";
        }
        else if (average >= 60) {
            return "D";
        }
        else if (average >= 50) {
            return "E";
        }
        else {
            return "F";
        }

    }

}


// Students Array

let studentsList = [];


// Get HTML Elements

let studentName = document.getElementById("studentName");

let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");

let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");
let mercyBtn = document.getElementById("mercyBtn");

let errorMessage = document.getElementById("errorMessage");

let studentsContainer = document.getElementById("studentsContainer");

let reportContainer = document.getElementById("reportContainer");


// Display Students

function displayStudents() {

    if (studentsList.length === 0) {

        studentsContainer.innerHTML =
            '<p class="empty-text">No students added yet.</p>';

        return;

    }

    studentsContainer.innerHTML = studentsList.map((student, index) => {

        return `
            <div class="student-item">

                <p><strong>Student:</strong> ${escapeHTML(student.name)}</p>

                <p><strong>Average:</strong> ${student.calculateAverage().toFixed(2)}</p>

                <p><strong>Grade:</strong> ${student.getGrade()}</p>

                <p><strong>Attendance:</strong> ${student.attendance}%</p>

            </div>
        `;

    }).join("");

}


// Escape HTML characters in student names
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });

}


// Add Student Button

addStudent.onclick = function() {

    errorMessage.hidden = true;
    errorMessage.textContent = "";

    try {

        let name = studentName.value.trim();

        if (name === "") {
            throw new Error("Please enter student name.");
        }

        let grades = [
            grade1.value,
            grade2.value,
            grade3.value
        ];

        let attendanceValue = attendance.value;

        // Create new student object
        let newStudent = new Student(name, grades, attendanceValue);

        // Save student
        studentsList.push(newStudent);

        // Display students
        displayStudents();

        // Clear input fields
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        reportContainer.innerHTML = "";

    }

    catch(error) {

        errorMessage.textContent = error.message;
        errorMessage.hidden = false;

    }

};


// Mercy Committee Button

mercyBtn.onclick = function() {

    reportContainer.innerHTML = "";

    // Filter students with average between 40 and 49
    let strugglingStudents = studentsList.filter(student => {

        let average = student.calculateAverage();

        return average >= 40 && average <= 49;

    });


    // Check if there are no struggling students
    if (strugglingStudents.length === 0) {

        reportContainer.innerHTML = `
            <div class="report-box">

                <h4>Final Report</h4>

                <p>No students need mercy marks.</p>

            </div>
        `;

        return;

    }


    // Add 5 mercy marks to each average
    let studentsAfterMercy = strugglingStudents.map(student => {

        return {

            name: student.name,

            oldAverage: student.calculateAverage(),

            newAverage: student.calculateAverage() + 5

        };

    });


    // Calculate general average using reduce
    let totalAverage = studentsAfterMercy.reduce((sum, student) => {

        return sum + student.newAverage;

    }, 0);


    let finalAverage = totalAverage / studentsAfterMercy.length;


    // Display final report
    reportContainer.innerHTML = `

        <div class="report-box">

            <h4>Mercy Committee Final Report</h4>

            <p>
                <strong>Number of struggling students:</strong>
                ${studentsAfterMercy.length}
            </p>

            <p><strong>Students Names:</strong></p>

            <ul>
                ${studentsAfterMercy.map(student => `
                    <li>
                        ${escapeHTML(student.name)}
                        - Old Average: ${student.oldAverage.toFixed(2)}
                        - New Average: ${student.newAverage.toFixed(2)}
                    </li>
                `).join("")}
            </ul>

            <div class="report-average">
                General Average After Mercy:
                ${finalAverage.toFixed(2)}
            </div>

        </div>

    `;

};
