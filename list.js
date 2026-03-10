const task = document.getElementById("tx");
const add = document.getElementById("add");
const list = document.getElementById("taskList");

add.addEventListener("click", function()
{
    const newTask = task.value;
    if (newTask === "")
        return;
    
    const li = document.createElement("li");
    const span = document.createElement("span");
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.title = "Delete Task";

    span.textContent = newTask;
    
    li.appendChild(checkBox);
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
    task.value = "";
    
    checkBox.addEventListener("change", function() {
        li.classList.toggle("completed");
    });
    
    delBtn.addEventListener("click", function() {
        li.remove();
    })
});