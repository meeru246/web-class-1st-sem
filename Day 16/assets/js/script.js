const ulElement = document.createElement
("ul");

console.log(ulElement);
document.body.appendChild(ulElement);

const liElement = document.createElement("li");

liElement.textContent = "List item 1";

ulElement.appendChild(liElement);

ulElement.remove();
const formElement = document.
const inputElement =document.
createElement("input");

inputElement.setAttribute("type","password");
inputElement.setAttribute("placeholder","Enter");
document.body.appendChild(inputElement);


formElement.appendChild

let count=2;
function addParagraph()
{
    const pEl = document.createElement("p");
    pEl .textContent `New paragraph ${count++}`;
    count++;


}

 