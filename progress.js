const table = document.getElementById("courseTable");

// Get completed courses from localStorage
const completed = JSON.parse(localStorage.getItem("completed")) || [];

// Fill course table with progress per course
courses.forEach(function (c) {
  const isCompleted = completed.includes(c.name);
  const score = localStorage.getItem(`${c.name}-score`);
  const percent = isCompleted ? 100 : score ? parseInt(score, 10) : 0;
  const statusText = isCompleted ? "Completed" : score ? `${percent}%` : "Not started";

  table.innerHTML +=
    "<tr>" +
    "<td>" + c.name + "</td>" +
    "<td>" + c.lessons.length + "</td>" +
    "<td>" + percent + "% (" + statusText + ")</td>" +
    "</tr>";
});

// Calculate overall progress (based on completed courses)
let overallPercent = 0;
if (courses.length > 0) {
  overallPercent = Math.round((completed.length / courses.length) * 100);
}

// Update progress bar
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
progressBar.value = overallPercent;
progressText.innerText = overallPercent + "% completed";