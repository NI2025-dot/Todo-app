
// Import functions from other files
import { getTasks } from "./api.js";

import {
    displayTasks,
    showMessage,
    setupForm
} from "./ui.js";

// Store all tasks
let tasks = [];

// Show tasks on the page
function render() {

    displayTasks(
        tasks,
        toggleTask,
        deleteTask
    );

}

// Load tasks from API
async function loadTasks() {

    showMessage("Loading tasks...", "info");

    try {

        tasks = await getTasks();

        showMessage("", "info");

        render();

    } catch (error) {

        showMessage(
            "Sorry! Unable to load tasks. Please try again."
        );

        console.log(error);

    }

}

// Add new task
function addTask(title) {

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.push(newTask);

    showMessage("Task added successfully!", "info");

    render();

}

// Mark task as completed or incomplete
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    render();

}

// Delete task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });

    showMessage("Task deleted successfully!", "info");

    render();

}

// Connect form with addTask function
setupForm(addTask);

// Load API tasks when page opens
loadTasks();
