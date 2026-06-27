let Name = window.prompt("Whats Your Name");

document.getElementById("h1").textContent = "Hello "+ Name

let task; 
let taskList = document.getElementById("Todolist");

let tasks = JSON.parse(localStorage.getItem("tasks")) || []; //for local storage

document.getElementById("submit").onclick = function(){
    task = document.getElementById("addtask")

    let li = document.createElement("li");
    const taskText = task.value;
    li.textContent = taskText;
    li.classList.add("taskitem")

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete")
    deleteBtn.onclick = function () {
        li.remove();

        tasks = tasks.filter(t => t !== taskText);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkbox")

    li.append(checkbox);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    
    tasks.push(taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    task.value = "";
};



tasks.forEach(function(savedTask) {

    let li = document.createElement("li");
    li.textContent = savedTask;
    li.classList.add("taskitem");

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete");

    deleteBtn.onclick = function () {
        li.remove();

        tasks = tasks.filter(task => task !== savedTask);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkbox");

    li.append(checkbox);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

});
