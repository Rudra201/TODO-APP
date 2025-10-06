let addBtn = document.getElementById("addtask");
let livalue = document.getElementById("text");
let parentUL = document.getElementById("taskList");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function showTasks() {
  parentUL.innerHTML = ""; 

  tasks.forEach((t, index) => {
    let dynimicLi = document.createElement("li");
    dynimicLi.innerText = t;
    dynimicLi.classList.add("task-item");

    
    let createdBtn = document.createElement("button");
    createdBtn.innerText = "Delete";
    createdBtn.classList.add("delete-btn");

    dynimicLi.addEventListener("dblclick",()=>{
let newinput = document.createElement("input");
 
newinput.classList.add("text");
       dynimicLi.innerHTML = nnn;
       
    })

    createdBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      showTasks(); 
    });


    dynimicLi.appendChild(createdBtn);
    parentUL.appendChild(dynimicLi);
  });
}


function addTasks() {
  let taskText = livalue.value.trim();
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  tasks.unshift(taskText); 
  localStorage.setItem("tasks", JSON.stringify(tasks));
  livalue.value = ""; 
  showTasks(); 
}

addBtn.addEventListener("click", addTasks);
document.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTasks();
  }
});


showTasks();
