let form=document.getElementById("taskForm");
let taskList=document.getElementById("taskList");
let currentFilter="all";
function saveTasks()
{
    localStorage.setItem("tasks",JSON.stringify(tasks));
}


let filterButtons=document.querySelectorAll("#filters button");

for(let i=0;i<filterButtons.length;i++)
{
    filterButtons[i].addEventListener("click",function()
    {
        currentFilter=this.dataset.filter;
        renderTasks();
    });
}



let tasks=[];

let storedTasks=localStorage.getItem("tasks");
if(storedTasks!==null)
{
    tasks=JSON.parse(storedTasks);
}


form.addEventListener("submit",function(event)
{
    event.preventDefault();

    let title=document.getElementById("title").value;
    let category=document.getElementById("category").value;
    let priority=document.getElementById("priority").value;
    let description=document.getElementById("description").value;
    let dueDate=document.getElementById("date").value;

    let task={
        title:title,
        category:category,
        priority:priority,
        description:description,
        dueDate:dueDate,
        status:"Pending"
    };

    tasks.push(task);
    
    saveTasks();
    renderTasks();
    form.reset();
});

function renderTasks()
{
    taskList.innerHTML="<h2>Your Tasks</h2>";

    for(let i=0;i<tasks.length;i++)
    {
        let t=tasks[i];
        if(currentFilter==="pending" && t.status!=="Pending")
        {
            continue;
        }
        if(currentFilter==="completed" && t.status!=="Completed")
        {
            continue;
        }

        let div=document.createElement("div");

        let text=document.createElement("span");
        text.textContent=
            t.title+" | "+
            t.category+" | "+
            t.priority+" | "+
            t.dueDate+" | "+
            t.status;

        let toggleButton=document.createElement("button");
        toggleButton.textContent=
            t.status==="Pending" ? "Mark Completed" : "Mark Pending";

        toggleButton.addEventListener("click",function()
        {
            if(t.status==="Pending")
            {
                t.status="Completed";
            }
            else
            {
                t.status="Pending";
            }
            saveTasks();
            renderTasks();
        });

        let deleteButton=document.createElement("button");
        deleteButton.textContent="Delete";

        deleteButton.addEventListener("click",function()
        {
            tasks.splice(i,1);
            saveTasks();
            renderTasks();
        });

        let buttonGroup=document.createElement("div");

        buttonGroup.appendChild(toggleButton);
        buttonGroup.appendChild(deleteButton);

        div.appendChild(text);
        div.appendChild(buttonGroup);

        taskList.appendChild(div);
    }
}
renderTasks();

