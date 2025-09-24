let todoarray = JSON.parse(localStorage.getItem("todoarray")) || [];

document.querySelector(`.add-button`).addEventListener(`click`, () => {
  getelement();
})

function getelement() {
  let listelement = document.querySelector(`.js-input`);
  task = listelement.value;
  let dateelement = document.querySelector(`.js-date`);
  date = dateelement.value;

  todoarray.push({
    todo: task,
    date: date,
  });

  render();

  listelement.value = "";
  dateelement.value = "";
}

function render() {
  let html = "";

  todoarray.forEach((todoobject, index) => {
    const { todo, date } = todoobject;
    html += `
    <div>${todo}</div>
    <div>${date}</div>
    <button class="dlt-btn delete-button">Delete</button>
    `;
  });

  let result = document.querySelector(`.todo-display`);
  result.innerHTML = html;
  localStorage.setItem("todoarray", JSON.stringify(todoarray));

    deleteelement();
}

function deleteelement() {
  document.querySelectorAll(`.delete-button`).forEach((deletebutton,index) => {
    deletebutton.addEventListener(`click` , () => {
todoarray.splice(index, 1);
  render();
    })
  })
  
}

render();