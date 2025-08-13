function getAverage(scores) {
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return (sum / scores.length).toFixed(1);
}

function getGrade(score) {
  if (score === 100) return "A+";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(scores, studentScore) {
  const average = getAverage(scores);
  const grade = getGrade(studentScore);
  const passed = hasPassingGrade(studentScore);
  return `Class average: ${average}. Your grade: ${grade}. You ${passed ? "passed" : "failed"} the course.`;
}

function showResult() {
  const scoresInput = document.getElementById("scores").value;
  const studentScore = Number(document.getElementById("studentScore").value);
  const outputDiv = document.getElementById("output");

  if (!scoresInput || isNaN(studentScore)) {
    outputDiv.textContent = "Please enter valid inputs.";
    outputDiv.className = "result fail";
    outputDiv.style.display = "block";
    return;
  }

  const scoresArray = scoresInput.split(",").map(s => Number(s.trim()));
  const message = studentMsg(scoresArray, studentScore);

  outputDiv.textContent = message;
  outputDiv.className = "result " + (hasPassingGrade(studentScore) ? "pass" : "fail");
  outputDiv.style.display = "block";
}
