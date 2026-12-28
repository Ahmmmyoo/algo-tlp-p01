const defaultHydraFitData = {
  waterIntake: {
    hydrationGoal: 2500,
    totalWaterIntake: 0,
  },
  habitTracker: {
    habits: [],
  },
  calorieTracker: {
    totalCalories: 0,
  },
};

let hydraFitData = structuredClone(defaultHydraFitData);

const STORAGE_KEY = "HYDRA_FIT_DATA";

function saveHydraFitData(dataObject) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataObject));
  } catch (error) {
    console.log(`Error saving data locally: ${error}`);
  }
}

function saveData() {
  saveHydraFitData(hydraFitData);
}

function loadHydraFitData() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return structuredClone(hydraFitData);
    return JSON.parse(rawData);
  } catch {
    return structuredClone(hydraFitData);
  }
}

function loadData() {
  const savedData = loadHydraFitData();
  hydraFitData = {
    waterIntake: {
      ...defaultHydraFitData.waterIntake,
      ...(savedData?.waterIntake ?? {}),
    },
    habitTracker: {
      ...defaultHydraFitData.habitTracker,
      ...(savedData?.habitTracker ?? {}),
      habits: Array.isArray(savedData?.habitTracker?.habits)
        ? savedData.habitTracker.habits
        : [],
    },
    calorieTracker: {
      ...defaultHydraFitData.calorieTracker,
      ...(savedData?.calorieTracker ?? {}),
    },
  };
}

const Exercise = Object.freeze({
  RUNNING: 11,
  CYCLING: 8,
  YOGA: 4,
});

const Water = Object.freeze({
  Cup: 250,
  Bottle: 500,
});

function generateUUID() {
  return crypto.randomUUID();
}

class Habit {
  constructor(name, streak = 0) {
    this.id = generateUUID();
    this.name = name;
    this.streak = streak;
  }
}

function deleteLocalHydraFitData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    hydraFitData = structuredClone(defaultHydraFitData);
  } catch (error) {
    console.log(`Error deleting local data: ${error}`);
  }
}

function addWaterToTotal(intakeAmount) {
  try {
    if (Object.values(Water).includes(intakeAmount)) {
      loadData();
      hydraFitData.waterIntake.totalWaterIntake += intakeAmount;
      saveData();
    } else {
      throw Error(`Water intake amount invalid: ${intakeAmount}`);
    }
  } catch (error) {
    console.log(`Error incrementWater: ${error}`);
  }
}
function resetTotalWater() {
  try {
    loadData();
    hydraFitData.waterIntake.totalWaterIntake = 0;
    saveData();
  } catch (error) {
    console.log(`Error resetWater: ${error}`);
  }
}

function computeCalorie(exercise, duration) {
  if (
    !Object.values(Exercise).includes(exercise) ||
    !Number.isFinite(duration) ||
    duration <= 0
  )
    return -1;
  return exercise * duration;
}
function addCaloriesToTotal(exercise, duration) {
  try {
    const intakeAmount = computeCalorie(exercise, duration);
    if (intakeAmount === -1) {
      throw Error(`Error in computeCalorie`);
    }
    loadData();
    hydraFitData.calorieTracker.totalCalories += intakeAmount;
    saveData();
  } catch (error) {
    console.log(`Error addCaloriesToTotal: ${error}`);
  }
}
function resetTotalCalories() {
  try {
    loadData();
    hydraFitData.calorieTracker.totalCalories = 0;
    saveData();
  } catch (error) {
    console.log(`Error resetTotalCalorie: ${error}`);
  }
}

function addHabit(name, streak = 0) {
  try {
    if (typeof name !== "string" || name.trim() === "")
      throw Error(`Invalid habit name`);
    if (typeof streak !== "number" || !Number.isFinite(streak) || streak < 0)
      throw Error(`Invalid habit streak`);
    loadData();
    if (hydraFitData.habitTracker.habits.length >= 4) {
      throw Error(`Current habits are more than 4`);
    }
    const newHabit = new Habit(name.trim(), streak);
    hydraFitData.habitTracker.habits.push(newHabit);
    saveData();
    return true;
  } catch (error) {
    console.log(`Error in addHabit: ${error}`);
    return false;
  }
}
function incrementHabitStreak(habitUUID) {
  try {
    loadData();
    const habit = hydraFitData.habitTracker.habits.find(
      (habit) => habit.id === habitUUID,
    );
    if (!habit) {
      throw Error(`Habit not found: ${habitUUID}`);
    }
    habit.streak += 1;
    saveData();
  } catch (error) {
    console.log(`Error in incrementHabitStreak: ${error}`);
  }
}
function deleteHabit(habitUUID) {
  try {
    loadData();
    hydraFitData.habitTracker.habits = hydraFitData.habitTracker.habits.filter(
      (habit) => habit.id !== habitUUID,
    );
    saveData();
  } catch (error) {
    console.log(`Error in deleteHabit: ${error}`);
  }
}

const waterProgress = document.getElementById("waterProgress");
const waterBadge = document.getElementById("waterBadge");

const cupButton = document.getElementById("cupButton");
const bottleButton = document.getElementById("bottleButton");
const waterResetButton = document.getElementById("waterResetButton");

const habitDiv = document.getElementById("habitDiv");

const habitInput = document.getElementById("habitInput");
const habitAddButton = document.getElementById("habitAddButton");

const currentCal = document.getElementById("currentCal");

const activitySelect = document.getElementById("activity-select");
const durationInput = document.getElementById("duration-input");
const addCalorie = document.getElementById("addCalorie");
const calorieResetButton = document.getElementById("calorieResetButton");
const deleteLocalDataButton = document.getElementById("deleteLocalDataButton");

function renderData() {
  loadData();

  const waterGoal = Number(hydraFitData.waterIntake.hydrationGoal) || 2500;
  const waterTotal = Number(hydraFitData.waterIntake.totalWaterIntake) || 0;
  const waterPercent =
    waterGoal > 0 ? Math.min((waterTotal / waterGoal) * 100, 100) : 0;

  if (waterProgress) {
    waterProgress.max = 100;
    waterProgress.value = waterPercent;
    waterProgress.classList.toggle("is-complete", waterTotal >= waterGoal);
    waterProgress.setAttribute(
      "aria-label",
      `${waterTotal} of ${waterGoal} milliliters consumed`,
    );
  }

  const waterGoalText = document.querySelector(".water > p:first-child");
  if (waterGoalText)
    waterGoalText.textContent = `Hydration goal: ${waterGoal} ml`;

  if (waterBadge) {
    waterBadge.classList.toggle("is-complete", waterTotal >= waterGoal);
    waterBadge.textContent =
      waterTotal >= waterGoal
        ? `Daily goal complete! ${waterTotal} / ${waterGoal} ml`
        : `${waterTotal} / ${waterGoal} ml · ${waterGoal - waterTotal} ml to go`;
  }

  if (bottleButton) bottleButton.textContent = `+ ${Water.Bottle}ml (1 bottle)`;

  if (currentCal) {
    const calories = Number(hydraFitData.calorieTracker.totalCalories) || 0;
    const calorieFontSize =
      20 + Math.round((Math.min(calories, 10000) / 10000) * 30);
    currentCal.innerHTML = `You burned <span style="font-size:${calorieFontSize}px">${calories}</span> kcal today`;
  }

  if (!habitDiv) return;

  const habitTracker = habitDiv.parentElement;
  habitTracker
    .querySelectorAll(".renderedHabit, .emptyHabits")
    .forEach((item) => item.remove());
  habitDiv.hidden = true;

  const habits = hydraFitData.habitTracker.habits;
  if (habits.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "emptyHabits";
    emptyMessage.textContent = "Add a habit to start tracking your streak.";
    habitTracker.append(emptyMessage);
    return;
  }

  habits.forEach((habit) => {
    const card = document.createElement("div");
    card.className = "habitDiv renderedHabit";

    const name = document.createElement("p");
    name.className = "habitName";
    name.textContent = habit.name;

    const streak = document.createElement("p");
    streak.className = "streakCount";
    streak.textContent = `${habit.streak >= 1 ? "🔥" : ""} ${habit.streak} day${habit.streak === 1 ? "" : "s"} streak`;

    const actions = document.createElement("div");
    const logButton = document.createElement("button");
    logButton.type = "button";
    logButton.textContent = "Log Today";
    logButton.addEventListener("click", () => {
      incrementHabitStreak(habit.id);
      renderData();
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "habitDeleteButton";
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", () => {
      deleteHabit(habit.id);
      renderData();
    });

    actions.append(logButton, removeButton);
    card.append(name, streak, actions);
    habitTracker.append(card);
  });
}

cupButton?.addEventListener("click", () => {
  addWaterToTotal(Water.Cup);
  renderData();
});

bottleButton?.addEventListener("click", () => {
  addWaterToTotal(Water.Bottle);
  renderData();
});

waterResetButton?.addEventListener("click", () => {
  resetTotalWater();
  renderData();
});

habitAddButton?.addEventListener("click", () => {
  const name = habitInput.value.trim();
  if (!name) {
    habitInput.setCustomValidity("Enter a habit name first.");
    habitInput.reportValidity();
    return;
  }
  const added = addHabit(name);
  if (added) habitInput.value = "";
  renderData();
});

habitInput?.addEventListener("input", () => habitInput.setCustomValidity(""));

habitInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") habitAddButton?.click();
});

addCalorie?.addEventListener("click", () => {
  const exercise = Exercise[activitySelect.value.toUpperCase()];
  const duration = Number(durationInput.value);
  if (!exercise || !Number.isFinite(duration) || duration <= 0) return;
  addCaloriesToTotal(exercise, duration);
  durationInput.value = "";
  renderData();
});

calorieResetButton?.addEventListener("click", () => {
  resetTotalCalories();
  renderData();
});

deleteLocalDataButton?.addEventListener("click", () => {
  const confirmed = window.confirm(
    "Delete all HydraFit data saved in this browser? This cannot be undone.",
  );
  if (!confirmed) return;

  deleteLocalHydraFitData();
  renderData();
});

renderData();
