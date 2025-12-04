function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let taskDateTime = document.getElementById("taskDateTime").value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    li.innerHTML = `
        <div>
            <span class="task-text">${taskText}</span>
            <div class="date-time">${taskDateTime ? "📅 " + taskDateTime : ""}</div>
        </div>
        <div class="buttons">
            <button class="complete-btn" onclick="completeTask(this)">Done</button>
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    taskList.appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function completeTask(btn) {
    let li = btn.parentElement.parentElement;
    li.classList.toggle("completed");
}

function editTask(btn) {
    let li = btn.parentElement.parentElement;
    let taskTextSpan = li.querySelector(".task-text");

    let newText = prompt("Edit your task:", taskTextSpan.textContent);

    if (newText !== null && newText.trim() !== "") {
        taskTextSpan.textContent = newText;
    }
}
