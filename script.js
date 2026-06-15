const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <div class="task-left">
            <input type="checkbox">
            <span>${taskText}</span>
        </div>
        <button class="delete-btn">Delete</button>
    `;

    const checkbox = li.querySelector("input");
    checkbox.addEventListener("change", function(){
        li.classList.toggle("completed");
    });

    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
}