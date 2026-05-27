const task=document.getElementById("input-task");
const taskLists = document.querySelectorAll('.task-list');
const button=document.getElementById("Add-task");
const todoListContainer = document.querySelector(".todo-container .task-list");
let draggedItem = null;
// Handle column drop zones
taskLists.forEach(listZone=>{
    listZone.addEventListener("dragover",(e)=>{
        e.preventDefault();
    });
    listZone.addEventListener("drop",()=>{
        if(draggedItem){
           listZone.appendChild(draggedItem);
        }
    });
});
button.addEventListener("click",()=>{
    const inputVal=task.value.trim();
    if(inputVal===""){
        alert("Enter a task!");
    }else{
        Addtask(inputVal);
        task.value="";
    }
})
// Handle item drag events
function Addtask(item){
    const list=document.createElement("div");
    list.textContent=item;
    list.className="list";
    list.draggable=true;
    list.addEventListener("dragstart", () => {
        draggedItem = list;
        setTimeout(() => list.style.display = "none", 0);
    });

    list.addEventListener("dragend", () => {
        setTimeout(() => {
             list.style.display = "flex";
            draggedItem = null;
        }, 0);
    });
    todoListContainer.appendChild(list);

}