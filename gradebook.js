
const students = [
    {
        name: "Melika",
        grades: [95, 92, 98]
    },
    {
        name: "Baran",
        grades: [85, 82, 88]
    },
    {
        name: "Ali",
        grades: [75, 78, 72]
    },
    {
        name: "Nima",
        grades: [55, 60, 58]
    },
    {
        name: "Sara",
        grades: [90, 94, 96]
    }
];

function calculateAverage(grades) {
    if (!Array.isArray(grades) || grades.length === 0) {
        return 0;
    }

    let sum = 0;

    for (const grade of grades) {
        sum += grade;
    }

    return sum / grades.length;
}

function getLetterGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}

function isHonorStudent(average) {
    return average >= 90;
}

function isAtRisk(average) {
    return average < 60;
}

function calculateClassAverage() {
    if (students.length === 0) {
        return 0;
    }

    let total = 0;

    for (const student of students) {
        total += calculateAverage(student.grades);
    }

    return total / students.length;
}

function countHonorStudents() {
    let count = 0;

    for (const student of students) {
        const average = calculateAverage(student.grades);

        if (isHonorStudent(average)) {
            count++;
        }
    }

    return count;
}

function countAtRiskStudents() {
    let count = 0;

    for (const student of students) {
        const average = calculateAverage(student.grades);

        if (isAtRisk(average)) {
            count++;
        }
    }

    return count;
}

const classAverageDisplay = document.querySelector("#class-average");
const honorCountDisplay = document.querySelector("#honor-count");
const riskCountDisplay = document.querySelector("#risk-count");
const studentTableBody = document.querySelector("#student-table-body");

if (
    !classAverageDisplay ||
    !honorCountDisplay ||
    !riskCountDisplay ||
    !studentTableBody
) {
    throw new Error("Required HTML elements were not found.");
}

function createStudentRow(student) {
    const row = document.createElement("tr");

    const average = calculateAverage(student.grades);
    const roundedAverage = average.toFixed(2);
    const letterGrade = getLetterGrade(average);

    let status = "Pass";
    let badgeClass = "badge-pass";

    if (isHonorStudent(average)) {
        status = "Honor";
        badgeClass = "badge-honor";
    } else if (isAtRisk(average)) {
        status = "At Risk";
        badgeClass = "badge-risk";
    }

    const nameCell = document.createElement("td");
    nameCell.textContent = student.name;

    const averageCell = document.createElement("td");
    averageCell.textContent = roundedAverage;

    const gradeCell = document.createElement("td");
    gradeCell.textContent = letterGrade;

    const statusCell = document.createElement("td");

    const badge = document.createElement("span");
    badge.classList.add(badgeClass);
    badge.textContent = status;

    statusCell.appendChild(badge);

    row.appendChild(nameCell);
    row.appendChild(averageCell);
    row.appendChild(gradeCell);
    row.appendChild(statusCell);

    return row;
}

function renderStudents() {
    studentTableBody.textContent = "";

    for (const student of students) {
        const studentRow = createStudentRow(student);

        studentTableBody.appendChild(studentRow);
    }
}

function updateDashboard() {
    classAverageDisplay.textContent =
        calculateClassAverage().toFixed(2);

    honorCountDisplay.textContent =
        countHonorStudents();

    riskCountDisplay.textContent =
        countAtRiskStudents();
}

function render() {
    renderStudents();
    updateDashboard();
}

render();
