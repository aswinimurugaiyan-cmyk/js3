// ===========================
// Employee Task Tracker
// ===========================

// ---- Global Scope ----
let tasks = []; // global array to store all tasks

// ---- Hoisting Demo ----
console.log("Hoisted var inside loop demo:");
for (var i = 0; i < 1; i++) {
    var hoistedVar = "I am hoisted inside loop";
}
console.log(hoistedVar); // accessible due to var hoisting

console.log("\nCalling hoisted function before declaration:");
logTasks(); // function declaration hoisting

// ---- Functions ----

// 1. Function Declaration
function assignTask(employeeName, taskName, priority = 1) {
    let task = { 
        id: tasks.length + 1, 
        employeeName, 
        taskName, 
        priority, 
        status: "Pending" 
    }; // local scope
    tasks.push(task); // push() array method
    console.log(`✅ Task assigned to ${employeeName}: ${taskName}`);
}

// 2. Nested Function to demonstrate scope
function completeTask(taskId) {
    function markCompleted(task) {
        task.status = "Completed";
    }

    const task = tasks.find(t => t.id === taskId); // find() array method
    if (task) {
        markCompleted(task);
        console.log(`🎯 Task ID ${taskId} marked as completed`);
    } else {
        console.log("❌ Task not found");
    }
}

// 3. Get pending tasks
const getPendingTasks = () => tasks.filter(t => t.status === "Pending"); // filter() array method

// Update task status using findIndex
function updateTaskStatus(taskId, status) {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        tasks[index].status = status;
        console.log(`📝 Task ID ${taskId} status updated to ${status}`);
    }
}

// Merge two employee task lists
function mergeTasks(employeeTasks) {
    tasks = tasks.concat(employeeTasks); // concat() array method
}

// Sort tasks by priority
function sortTasks() {
    tasks.sort((a, b) => b.priority - a.priority); // sort() array method
}

// Print all tasks
function logTasks() {
    console.log("\n📌 All Tasks:");
    tasks.forEach(t => {
        console.log(`#${t.id} | ${t.employeeName} | ${t.taskName} | Priority: ${t.priority} | Status: ${t.status}`);
    });
}

// ---- Example Usage ----
assignTask("Alice", "Prepare Report", 3);
assignTask("Bob", "Update Database", 2);
assignTask("Charlie", "Client Call", 1);

completeTask(2);

console.log("\nPending Tasks:", getPendingTasks());

updateTaskStatus(3, "Completed");

let newEmployeeTasks = [
    {id: 4, employeeName: "David", taskName: "Design Mockup", priority: 2, status: "Pending"}
];
mergeTasks(newEmployeeTasks);

sortTasks();
logTasks();
