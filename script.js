// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');

// Load tasks from LocalStorage or initialize an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks array to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to render tasks on the screen
function renderTasks() {
    taskList.innerHTML = ''; // Clear current display

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button class="complete-btn" onclick="toggleComplete(${index})">✓</button>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">X</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// CREATE: Add a new task
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    
    if (taskText !== '') {
        tasks.push({ text: taskText, completed: false });
        todoInput.value = ''; // Clear input field
        saveTasks();
        renderTasks();
    }
});

// UPDATE: Toggle completed status
window.toggleComplete = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// UPDATE: Edit task text
window.editTask = function(index) {
    const newTaskText = prompt("Edit your task:", tasks[index].text);
    if (newTaskText !== null && newTaskText.trim() !== "") {
        tasks[index].text = newTaskText.trim();
        saveTasks();
        renderTasks();
    }
}

// DELETE: Remove task
window.deleteTask = function(index) {
    tasks.splice(index, 1); // Remove item from array
    saveTasks();
    renderTasks();
}

// Initial render when the page loads
renderTasks();