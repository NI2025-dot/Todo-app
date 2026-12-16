
// Get HTML elements
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const message = document.getElementById("message");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

// Show message
export function showMessage(text, type = "error") {

    message.textContent = text;

    if (type === "error") {
        message.style.color = "red";
    } else {
        message.style.color = "#1e3a5f";
    }
}

// Update task count
export function updateCount(tasks) {

    const completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    taskCount.textContent =
        completed + " of " + tasks.length + " completed";
}

// Display tasks
export function displayTasks(tasks, onToggle, onDelete) {

    // Clear previous tasks
    taskList.innerHTML = "";

    // Update count
    updateCount(tasks);

    // Empty state
    if (tasks.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.textContent = "No tasks available. Add a new task!";
        emptyItem.className = "empty-state";

        taskList.appendChild(emptyItem);

        return;
    }

    // Create each task
    tasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            onToggle(task.id);
        });

        // Task title
        const span = document.createElement("span");

        span.textContent = task.title;

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            onDelete(task.id);
        });

        // Add elements to list
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });
}

// Handle add task form
export function setupForm(onAdd) {

    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = taskInput.value.trim();

        // Reject empty task
        if (title === "") {

            showMessage("Please enter a task!");

            return;
        }

        // Add task
        onAdd(title);

        // Clear input
        taskInput.value = "";

    });
}
