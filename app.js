let tasks = [];

const addTask = ()=> {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if (text){
        tasks.push({text: text, completed: false});
        taskInput.value = "";
        updateTaskList();
        updateStats();
    }
};

const toggleTaskComplete = (index) =>{
    tasks[index].completed = !tasks[index].completed;
    //console.log(tasks[index].completed);
    updateTaskList();
    updateStats();
};

const deleteTask = (index) =>{
    tasks.splice(index,1);
    //console.log(tasks);
    updateTaskList();
    updateStats();  
}

const editTask = (index) =>{
    const taskInput = document.getElementById("taskInput");
    taskInput.value = tasks[index].text;

    tasks.splice(index, 1);
    updateTaskList();
    updateStats();
}

const updateStats = ()=>{
    const completeTask = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;
    const progress = (completeTask/totalTasks)*100;
    const progressBar = document.getElementById("progress");

    progressBar.style.width = `${progress}%`;

    document.getElementById("numbers").innerText = `${completeTask} / ${totalTasks}`;

    
};

const updateTaskList = ()=>{
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    tasks.forEach((task,index) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? "completed" : ""}">
                <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <img src="edit.png" height="26px" width="26px" onclick="editTask(${index})">
                <img src="delete.png" height="26px" width="26px" onclick="deleteTask(${index})"> 
            </div>
        </div>
        `;
        listItem.addEventListener("change", ()=> toggleTaskComplete(index));
        taskList.append(listItem);
    });
};

document.getElementById("newTask").addEventListener("click", function(e){
    e.preventDefault();

    addTask();
});

 