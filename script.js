
const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

function display() {

    let dept = document.getElementById("department").value;

    // filter()
    let filtered = enrollments.filter(s =>
        dept === "All" || s.department === dept
    );

    // Display records
    document.getElementById("records").innerHTML =
        filtered.map(s =>
            `<p>${s.studentName} | ${s.rollNumber} |
            ${s.courseName} | ${s.department} | ${s.status}</p>`
        ).join("");

    // map()
    let names = filtered.map(s => s.studentName);

    document.getElementById("names").innerHTML =
        names.join(", ");

    // map() for JavaScript students
    let jsStudents = filtered
        .filter(s => s.courseName === "JavaScript")
        .map(s => s.studentName);

    document.getElementById("jsStudents").innerHTML =
        jsStudents.join(", ");

    // reduce()
    let total = filtered.reduce((count, s) => {
        return count + (s.courseName === "JavaScript" &&
                        s.status === "Enrolled" ? 1 : 0);
    }, 0);

    document.getElementById("total").innerHTML = total;
}

display();
