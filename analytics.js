const students = [
  {
    id: 1,
    name: "Melika",
    scores: [88, 94, 76]
  },
  {
    id: 2,
    name: "Baran",
    scores: [65, 82, 91]
  },
  {
    id: 3,
    name: "Ali",
    scores: [79, 85, 72]
  },
  {
    id: 4,
    name: "Nima",
    scores: [95, 68, 84]
  },
  {
    id: 5,
    name: "Sara",
    scores: [73, 89, 96]
  }
];

let totalStudents = 0;
let passingStudents = 0;
let totalAverage = 0;

const results = [];

for (const student of students) {
  totalStudents++;

  const studentName = student.name || "No Name";

  let sum = 0;
  let index = 0;

  while (index < student.scores.length) {
    sum += student.scores[index];
    index++;
  }

  const average =
    student.scores.length > 0
      ? sum / student.scores.length
      : 0;

  let grade;

  if (average >= 90) {
    grade = "A";
  } else if (average >= 80) {
    grade = "B";
  } else if (average >= 70) {
    grade = "C";
  } else {
    grade = "F";
  }

  const passed = average >= 70;

  if (passed) {
    passingStudents++;
  }

  const status = passed ? "Passing" : "Failing";

  totalAverage += average;

  const studentResult = {
    id: student.id,
    name: studentName,
    scores: [...student.scores],
    average: average,
    grade: grade,
    status: status
  };

  results.push(studentResult);
}

const averageAll =
  totalStudents > 0
    ? totalAverage / totalStudents
    : 0;

console.log("Student Results:");

for (const studentResult of results) {
  console.log(studentResult);
}

console.log("Total Students:", totalStudents);
console.log("Passing Students:", passingStudents);
console.log("Failing Students:", totalStudents - passingStudents);
console.log("Average All:", averageAll);

console.log("Original Students:", students);