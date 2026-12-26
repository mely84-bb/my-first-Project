
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const STORAGE_KEY = "haftehNegarHabits";

function updateDateTime() {
    const now = new Date();

    const dateDisplay = document.querySelector("#current-date");
    const timeDisplay = document.querySelector("#current-time");

    if (dateDisplay && timeDisplay) {
        dateDisplay.textContent = now.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        timeDisplay.textContent = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);

function getWeekStartDate() {
    const today = new Date();
    const day = today.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    today.setDate(today.getDate() + difference);
    today.setHours(0, 0, 0, 0);

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}

function loadHabits() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData === null) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        const savedHabits = Array.isArray(parsedData)
            ? parsedData
            : parsedData.habits;

        if (!Array.isArray(savedHabits)) {
            return [];
        }

        const validHabits = savedHabits.filter(function (habit) {
            return (
                habit &&
                typeof habit.id === "number" &&
                typeof habit.title === "string" &&
                Array.isArray(habit.checks) &&
                habit.checks.length === 7 &&
                habit.checks.every(function (check) {
                    return typeof check === "boolean";
                })
            );
        });

        if (
            !Array.isArray(parsedData) &&
            parsedData.weekStart !== getWeekStartDate()
        ) {
            return validHabits.map(function (habit) {
                return {
                    ...habit,
                    checks: [false, false, false, false, false, false, false]
                };
            });
        }

        return validHabits;

    } catch (error) {
        return [];
    }
}

const habits = loadHabits();
const habitForm = document.querySelector("#habit-form");
const habitInput = document.querySelector("#habit-input");
const habitList = document.querySelector("#habit-list");
const errorMessage = document.querySelector("#error-message");
const weekProgressDisplay = document.querySelector("#week-progress");
const progressBar = document.querySelector("#progress-bar");
const todayCountDisplay = document.querySelector("#today-count");
const bestStreakDisplay = document.querySelector("#best-streak");
const weekDateDisplay = document.querySelector("#week-date");
const resetButton = document.querySelector("#reset-button");

if (
    !habitForm ||
    !habitInput ||
    !habitList ||
    !errorMessage ||
    !weekProgressDisplay ||
    !progressBar ||
    !todayCountDisplay ||
    !bestStreakDisplay ||
    !weekDateDisplay ||
    !resetButton
) {
    throw new Error("Required HTML elements were not found.");
}

function saveHabits() {
    const savedData = {
        weekStart: getWeekStartDate(),
        habits: habits
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedData)
    );
}

function getTodayIndex() {
    const today = new Date().getDay();

    return today === 0 ? 6 : today - 1;
}

function getWeekRange() {
    const today = new Date();
    const start = new Date(today);
    const day = today.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    start.setDate(today.getDate() + difference);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);

    const options = {
        day: "numeric",
        month: "short"
    };

    const startText = start.toLocaleDateString("en-US", options);
    const endText = end.toLocaleDateString("en-US", options);

    return `${startText} - ${endText}`;
}

function getCompletedCount(habit) {
    let count = 0;

    for (const check of habit.checks) {
        if (check === true) {
            count++;
        }
    }

    return count;
}

function getProgress(habit) {
    const completed = getCompletedCount(habit);

    return Math.round((completed / 7) * 100);
}

function getBestStreak(habit) {
    let currentStreak = 0;
    let bestStreak = 0;

    for (const check of habit.checks) {
        if (check === true) {
            currentStreak++;

            if (currentStreak > bestStreak) {
                bestStreak = currentStreak;
            }
        } else {
            currentStreak = 0;
        }
    }

    return bestStreak;
}

function getOverallProgress() {
    let completedDays = 0;
    const totalDays = habits.length * 7;

    for (const habit of habits) {
        completedDays += getCompletedCount(habit);
    }

    if (totalDays === 0) {
        return 0;
    }

    return Math.round((completedDays / totalDays) * 100);
}

function getTodayCount() {
    const todayIndex = getTodayIndex();
    let count = 0;

    for (const habit of habits) {
        if (habit.checks[todayIndex] === true) {
            count++;
        }
    }

    return count;
}

function getOverallBestStreak() {
    let bestStreak = 0;

    for (const habit of habits) {
        const streak = getBestStreak(habit);

        if (streak > bestStreak) {
            bestStreak = streak;
        }
    }

    return bestStreak;
}

function createHabitCard(habit) {
    const card = document.createElement("article");
    card.classList.add("habit-card");
    card.dataset.habitId = habit.id;

    const header = document.createElement("div");
    header.classList.add("habit-header");

    const info = document.createElement("div");
    info.classList.add("habit-info");

    const title = document.createElement("h3");
    title.textContent = habit.title;

    const completedText = document.createElement("p");
    completedText.textContent = `${getCompletedCount(habit)} of 7 days this week`;

    const progress = document.createElement("span");
    progress.classList.add("habit-progress");
    progress.textContent = `${getProgress(habit)}%`;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${habit.title}`);

    info.appendChild(title);
    info.appendChild(completedText);

    header.appendChild(info);
    header.appendChild(progress);
    header.appendChild(deleteButton);

    const daysContainer = document.createElement("div");
    daysContainer.classList.add("habit-days");

    const todayIndex = getTodayIndex();

    for (let i = 0; i < days.length; i++) {
        const dayItem = document.createElement("div");
        dayItem.classList.add("day-item");

        const dayLabel = document.createElement("span");
        dayLabel.classList.add("day-label");
        dayLabel.textContent = days[i];

        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.classList.add("day-button");

        dayButton.dataset.dayIndex = i;

        const isCompleted = habit.checks[i];

        if (isCompleted) {
            dayButton.classList.add("completed");
            dayButton.textContent = "✓";
        }

        if (i === todayIndex) {
            dayButton.classList.add("today");
        }

        dayButton.setAttribute("aria-pressed", String(isCompleted));
        dayButton.setAttribute(
            "aria-label",
            `${days[i]}, ${isCompleted ? "completed" : "not completed"}`
        );

        dayItem.appendChild(dayLabel);
        dayItem.appendChild(dayButton);

        daysContainer.appendChild(dayItem);
    }

    card.appendChild(header);
    card.appendChild(daysContainer);

    return card;
}

function render() {
    habitList.textContent = "";

    if (habits.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.id = "empty-message";
        emptyMessage.textContent = "No habits yet. Add your first habit!";

        habitList.appendChild(emptyMessage);
    }

    for (const habit of habits) {
        const habitCard = createHabitCard(habit);

        habitList.appendChild(habitCard);
    }

    const overallProgress = getOverallProgress();

    weekProgressDisplay.textContent = `${overallProgress}%`;
    progressBar.value = overallProgress;

    todayCountDisplay.textContent = `${getTodayCount()} / ${habits.length}`;

    bestStreakDisplay.textContent = `${getOverallBestStreak()} Days`;

    weekDateDisplay.textContent = getWeekRange();
}

habitForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = habitInput.value.trim();

    if (title === "") {
        errorMessage.textContent = "Please enter a habit title.";
        habitInput.focus();
        return;
    }

    const newHabit = {
        id: Date.now(),
        title: title,
        checks: [false, false, false, false, false, false, false]
    };

    habits.push(newHabit);

    saveHabits();

    habitInput.value = "";
    errorMessage.textContent = "";

    render();
});

habitList.addEventListener("click", function (event) {
    const dayButton = event.target.closest(".day-button");

    if (dayButton) {
        const card = dayButton.closest(".habit-card");

        if (!card) {
            return;
        }

        const habitId = Number(card.dataset.habitId);
        const dayIndex = Number(dayButton.dataset.dayIndex);

        const habit = habits.find(function (item) {
            return item.id === habitId;
        });

        if (!habit) {
            return;
        }

        habit.checks[dayIndex] = !habit.checks[dayIndex];

        saveHabits();
        render();

        return;
    }

    const deleteButton = event.target.closest(".delete-button");

    if (deleteButton) {
        const card = deleteButton.closest(".habit-card");

        if (!card) {
            return;
        }

        const habitId = Number(card.dataset.habitId);

        const habitIndex = habits.findIndex(function (item) {
            return item.id === habitId;
        });

        if (habitIndex === -1) {
            return;
        }

        habits.splice(habitIndex, 1);

        saveHabits();
        render();
    }
});

resetButton.addEventListener("click", function () {
    const shouldReset = window.confirm("Reset all weekly checks?");

    if (!shouldReset) {
        return;
    }

    for (const habit of habits) {
        habit.checks.fill(false);
    }

    saveHabits();
    render();
});

render();



