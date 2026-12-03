const numbers=[1,2,3,4,5];
let count = 0;
for(let i=0; i<numbers.length; i++)
{
    count= count+numbers[i];
}
 let count2=0;
 

 numbers.forEach((value,index)=>{
    count2 += value;
    console.log(index);
 })
     console.log("count2",count2);
 //todo code
 const completion = document.
 querySelector(".completion");
 console.log(completion);

 const firstChildCompletion =
 completion.firstElementChild;
 console.log(firstChildCompletion);

 const lastChildCompletion =
 completion.lastElementChild;
 console.log(lastChildCompletion);

 const taskInputEl = document.
 querySelector(".input-todo input");

 const addBtn = document.getElementById
 ("addBtn");
 const middleChildCompletion=
 firstChildCompletion.nextElementSibling;

 console.log(middleChildCompletion);

 const todoList = document.getElementById("todo-list");

 const todoArray = [];
 let id=1;

 const renderCompletion = () =>
 {
lastChildCompletion.textContent =
 todoArray.length;
 };

 

function renderList(){
    todoList.innerHTML ="";
 todoArray.forEach((todo)=> {
    todoList.innerHTML +=  ` <div class="todo" dataset-id="${todo.id}">
            <input type="checkbox" />
            <div class="task">${todo.id}: ${todo.task}</div>
            <div class="btns">
                <button id="editBtn">Edit</button>
                <button id="deleteBtn">Delete</button>
            </div>
        </div>
        `;

        const allCheckBoxes = document.querySelectorAll("input[type='checkbox']");
        console.log(allCheckBoxes);

        allCheckBoxes.forEach(checkbox =>{
            checkbox.addEventListener("change", function(){
                const completed = document.querySelectorAll("input[type='checkbox']:checked")
                .length;

                firstChildCompletion.textContent = completed;
            })
        })

 });

}
addBtn.addEventListener("click",()=>{
        const newTaskValue = taskInputEl.value;
        console.log("Task", newTaskValue);

        const newTodo ={
            id,
            task: newTaskValue
        };
        todoArray.push(newTodo);
        id++;
        taskInputEl.value = "";
        renderCompletion();
        renderList();
});

 renderList();
 renderCompletion();
const a = "Miru";
console.log("Hi my name is" + a);

