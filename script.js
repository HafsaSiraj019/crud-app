
let tasks = [];
let editIndex = null;

// CREATE: Add a new task
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    if (editIndex === null) {
        tasks.push(task);
    } else {
        tasks[editIndex] = task;
        editIndex = null;
    }

    input.value = "";

    displayTasks();
}

// READ: Display all tasks
function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>

            <div class="actions">
                <button class="edit"
                    onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(li);
    });
}

// UPDATE: Edit an existing task
function editTask(index) {

    let input = document.getElementById("taskInput");

    input.value = tasks[index];

    editIndex = index;
}

// DELETE: Remove a task
function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}
