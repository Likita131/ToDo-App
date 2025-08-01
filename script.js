const add = () =>{
    const taskInput =document.getElementById("taskInput");
    const task = taskInput.value.trim();
   
   if(task!=""){
    display(task)
    taskInput.value = ""
   }
}

var counter = 1;

const display = (task) => {
    const taskCont = document.getElementById
    ("taskcontainer")

   

    let taskId=`task${counter}`
    console.log(taskId)

    //creating elements
  
   let taskBody = document.createElement('div');
   let taskName = document.createElement('p');
   let deleteIcon = document.createElement('i');
   taskBody.id=taskId;

   //Assigning the task

   taskName.textContent=task;
   //adding class name
   taskBody.classList =" w-full h-8 flex justify-between items-center pl-2"

   deleteIcon.classList =" h-5 w-5 ri-delete-bin-2-fill"

    deleteIcon.addEventListener("click",()=>{ 
        deleteTask(taskId)
    })

    taskName.addEventListener("click",()=>{
        taskdone(taskId);
    })
    // /deleteIcon.addEventListner("click",() =>{deleteTask(taskId)})


   taskBody.appendChild(taskName)
   taskBody.appendChild(deleteIcon)

   taskCont.appendChild(taskBody)
   
counter++;
}
const deleteTask = (taskId) =>{
    document.getElementById(taskId).remove();
}
const taskdone = (taskId)=>{
    const task = document.getElementById(taskId);
    const task_p = task.querySelector('p');

    task_p.classList.toggle("text-green-600")
    task_p.classList.toggle("line-through")
}
