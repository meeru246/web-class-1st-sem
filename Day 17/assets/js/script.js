const number=[1,2,3,4,5];
let count = 0;
for(let i=0; i<numbers.length; i++)
{
    count= count+numbers[i];
}
 let count2=0;
 

 number.forEach((value,index)=>{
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

 const todoList = [
    {id: 1,task:"task1"}
 ];
 let id=1;
 lastChildCompletion.textContent
 todoList.length;