const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const list = document.getElementById("expense-list");
const totalEl = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach(function (expense, index) {
    total += expense.amount;

    const li = document.createElement("li");
    li.innerHTML =
      "<span>" + expense.title + " (" + expense.category + ")</span>" +
      "<span>PKR " + expense.amount + " " +
      '<button onclick="deleteExpense(' + index + ')">X</button></span>';
    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  save();
  render();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  expenses.push({
    title: titleInput.value,
    amount: Number(amountInput.value),
    category: categoryInput.value
  });

  save();
  render();
  form.reset();
});

render();