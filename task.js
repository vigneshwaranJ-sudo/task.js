
const tasks = [];

function addTask(task) {
    tasks.push({
        id: tasks.length + 1,
        name: task,
        completed: false
    });
    console.log("Task added successfully!");
}

function viewTasks() {
    console.log("\n--- My Tasks ---");
    tasks.forEach(task => {
        console.log(
            `${task.id}. ${task.name} - ${task.completed ? "Completed" : "Pending"}`
        );
    });
}

function completeTask(id) {
    const task = tasks.find(task => task.id === id);

    if (task) {
        task.completed = true;
        console.log("Task completed!");
    } else {
        console.log("Task not found!");
    }
}

// Add tasks
addTask("Learn JavaScript");
addTask("Practice SQL");
addTask("Create GitHub Repository");

// Display tasks
viewTasks();

// Complete a task
completeTask(1);

// Display updated tasks
viewTasks();
