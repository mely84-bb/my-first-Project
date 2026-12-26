
let tasks = [];

let currentFilter = "all";

let nextTaskId = 1;

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const errorMessage = document.querySelector("#error-message");
const itemsRemaining = document.querySelector("#items-remaining");
const filterButtons = document.querySelector("#filter-buttons");

if (
    !taskForm ||
    !taskInput ||
    !taskList ||
    !errorMessage ||
    !itemsRemaining ||
    !filterButtons
) {
    throw new Error("Required HTML elements were not found.");
}

function getFilteredTasks() {
    if (currentFilter === "active") {
        return tasks.filter(function (task) {
            return !task.completed;
        });
    } else if (currentFilter === "completed") {
        return tasks.filter(function (task) {
            return task.completed;
        });
    } else {
        return tasks;
    }
}

function createTaskElement(task) {
    const listItem = document.createElement("li");
    listItem.classList.add("task-item");

    listItem.dataset.taskId = task.id;

    if (task.completed) {
        listItem.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("task-toggle");
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Complete task");

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Delete";

    deleteButton.setAttribute("aria-label", "Delete task");

    listItem.appendChild(checkbox);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);

    return listItem;
}

function renderTasks() {
    taskList.textContent = "";

    const filteredTasks = getFilteredTasks();

    for (const task of filteredTasks) {
        const taskElement = createTaskElement(task);

        taskList.appendChild(taskElement);
    }

    updateRemainingCount();
    updateFilterButtons();
}

function updateRemainingCount() {
    const remaining = tasks.filter(function (task) {
        return !task.completed;
    }).length;

    itemsRemaining.textContent =
        `${remaining} Items Remaining`;
}

function updateFilterButtons() {
    const buttons = filterButtons.querySelectorAll(".filter-button");

    for (const button of buttons) {
        const isActive = button.dataset.filter === currentFilter;

        button.classList.toggle("active", isActive);
    }
}

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        errorMessage.textContent = "Please enter a task.";
        taskInput.focus();
        return;
    }

    const newTask = {
        id: nextTaskId,
        title: title,
        completed: false
    };

    nextTaskId++;

    tasks.push(newTask);

    taskInput.value = "";
    errorMessage.textContent = "";

    currentFilter = "all";

    renderTasks();
});

taskInput.addEventListener("input", function () {
    errorMessage.textContent = "";
});

taskList.addEventListener("click", function (event) {
    const deleteButton = event.target.closest(".delete-button");

    const checkbox = event.target.closest(".task-toggle");

    const listItem = event.target.closest(".task-item");

    if (!listItem) {
        return;
    }

    const taskId = Number(listItem.dataset.taskId);

    const task = tasks.find(function (item) {
        return item.id === taskId;
    });

    if (!task) {
        return;
    }

    if (deleteButton) {
        tasks = tasks.filter(function (item) {
            return item.id !== taskId;
        });

    } else if (checkbox) {
        task.completed = checkbox.checked;

    } else {
        return;
    }

    renderTasks();
});

filterButtons.addEventListener("click", function (event) {
    const filterButton = event.target.closest(".filter-button");

    if (!filterButton) {
        return;
    }

    currentFilter = filterButton.dataset.filter;

    renderTasks();
});

renderTasks();
