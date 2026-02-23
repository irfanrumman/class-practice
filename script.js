// const titel = document.querySelector("title");

// titel.innerHTML = " I Am Irfan";

// document.title = "Irfan";

// const items = document.querySelectorAll("#items");

// const item = document.querySelector(".item:nth-child(2)");
// console.dir(item);
// item.style.color = "red";

// const items = document.querySelector("#items");

// console.dir(items.parentNode);

// console.log(document.querySelectorAll(".item"));

// const list = document.querySelector(".todo-list");

// const item = list.querySelector(".item");

// console.log(item.closest(".todo-list"));

// const parent = document.querySelector(".todo-list");

// const p = document.createElement("p");
// const p2 = document.createElement("p");

// p.textContent = "Irfan";
// p2.textContent = "kaka";

// const result = parent.append(p, "Haha", p2);
// console.log(result);

// const headerElement = document.getElementById("header");

// headerElement.addEventListener("mousemove", (e) => {
//   console.log("This has been mouse over");
//   console.log(e);
// });

// const inputElement = document.getElementById("new-task");

// inputElement.addEventListener("input", (e) => {
//   // console.log("input");
//   console.log(e.target.value);
// });

// const formElement = document.querySelector(".new-task-container");

// formElement.addEventListener("submit", (e) => {
//   e.preventDefault();
//   console.log("Submitted");
// });

//******************************************/

//  <li class="item"> <input type="checkbox" /><label>Learn CSS</label> </li>

function generateIncompleteTodo(incompliteTodoTitel) {
  const liElement = document.createElement("li");
  liElement.classList.add("item");

  const inputElement = document.createElement("input");
  inputElement.setAttribute("type", "checkbox");

  const labelElement = document.createElement("label");
  labelElement.textContent = incompliteTodoTitel;
  liElement.append(inputElement, labelElement);

  return liElement;
}

// <li class="item"> Learn HTML <button class="delete">Delete</button> </li>

function generateCompliteTodo(compliteTodoTitel) {
  const liElement = document.createElement("li");
  liElement.classList.add("item");
  liElement.textContent = compliteTodoTitel;

  const btnElement = document.createElement("button");
  btnElement.classList.add("delete");
  btnElement.textContent = "Delete";
  btnElement.onclick = deleteTask;

  liElement.appendChild(btnElement);

  return liElement;
}

function completeTask(e) {
  const todoRemove = e.target.parentNode;

  // document.getElementById("items").removeChild(todoRemove);
  todoRemove.remove();
  const completeTodo = todoRemove.querySelector("label").textContent;
  const completeElement = generateCompliteTodo(completeTodo);
  document.querySelector(".complete-list ul").append(completeElement);
}

function deleteTask(e) {
  const comleteItemcontainer = document.querySelector(".complete-list ul");
  const button = e.target;
  const liElement = button.parentNode;
  // liElement.remove();
  comleteItemcontainer.removeChild(liElement);
}

const addTaskForm = document.querySelector(".new-task-container");
addTaskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputBox = document.querySelector("#new-task");
  const taskTitel = inputBox.value;
  const inCompliteTodoElement = generateIncompleteTodo(taskTitel);
  inCompliteTodoElement
    .querySelector("input")
    .addEventListener("click", completeTask);
  document.querySelector("#items").appendChild(inCompliteTodoElement);

  // inputBox.value = "";
  // ata form er reset methode
  addTaskForm.reset();
});
