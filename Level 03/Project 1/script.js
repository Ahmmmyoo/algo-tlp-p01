
console.log("Script File");

let timeNode = document.getElementById("current-time");

const greets = ["Good Morning", "Good Afternoon", "Good Evening"];

let greetNode = document.getElementById("greet");

function getCurrentTimeAndSetGreet() {
  const currentTime = new Date();
  const currentHour = currentTime.getHours();

  switch (true) {
    case currentHour >= 5 && currentHour < 12:
      greetNode.textContent = greets[0];
      break;

    case currentHour >= 12 && currentHour < 18:
      greetNode.textContent = greets[1];
      break;

    default:
      greetNode.textContent = greets[2];
      break;
  }

  return currentTime
    .toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();
}

function setCurrentTimeToDiv() {
  timeNode.textContent = getCurrentTimeAndSetGreet();
}

setInterval(setCurrentTimeToDiv, 1000);

const taskDiv = document.getElementById("tasks");
const textInput = document.getElementById("textInput");
const inputButton = document.getElementById("inputButton");

let tasksArray = [];

function addTask(array = tasksArray, task) {
  if (array.length >= 3) {
    alert("A maximum of 3 tasks can be added.");
    return -1;
  }

  if (!task.trim()) {
    alert("Please enter a task.");
    return -1;
  }

  array.push(task);
  addTasksToDiv(task);

  return 1;
}

function addTasksToDiv(task) {
  const div = document.createElement("div");
  div.className = "taskDiv";

  const p = document.createElement("p");
  p.textContent = task;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.setAttribute("aria-label", `Mark ${task} as complete`);
  checkbox.addEventListener("change", () => {
    p.classList.toggle("completed", checkbox.checked);
  });

  const button = document.createElement("button");
  button.textContent = "Delete";
  button.className = "button delete";

  button.addEventListener("click", () => {
    div.remove();

    const index = tasksArray.indexOf(task);

    if (index !== -1) {
      tasksArray.splice(index, 1);
    }
  });

  div.appendChild(checkbox);
  div.appendChild(p);
  div.appendChild(button);

  taskDiv.appendChild(div);
}

// Initial tasks
addTask(
  tasksArray,
  "Type and add your custom task."
);

addTask(tasksArray, "Practice JavaScript");

// Input placeholder
textInput.placeholder = "Add a task";

// Add button
inputButton.addEventListener("click", () => {
  const result = addTask(tasksArray, textInput.value);

  if (result === 1) {
    textInput.value = "";
  }
});

// Pomodoro focus timer
const TIMER_DURATION = 30 * 60;
const timerDisplay = document.getElementById("timer-display");
const timerStart = document.getElementById("timer-start");
const timerPause = document.getElementById("timer-pause");
const timerReset = document.getElementById("timer-reset");
let remainingSeconds = TIMER_DURATION;
let timerInterval = null;

function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

timerStart.addEventListener("click", () => {
  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    if (remainingSeconds <= 0) {
      remainingSeconds = TIMER_DURATION;
      clearInterval(timerInterval);
      timerInterval = null;
    }
    renderTimer();
  }, 1000);
});

timerPause.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

timerReset.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  remainingSeconds = TIMER_DURATION;
  renderTimer();
});
