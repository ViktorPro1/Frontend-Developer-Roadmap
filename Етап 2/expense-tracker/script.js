const descInput = document.getElementById("descInput");
const amountInput = document.getElementById("amountInput");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalEl = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Відмалювати список
function renderExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((exp, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
      ${exp.desc} — ${exp.amount} грн
      <button onclick="deleteExpense(${index})">✖</button>
    `;
        expenseList.appendChild(li);
    });

    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    totalEl.textContent = total;

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Додати витрату
addBtn.addEventListener("click", () => {
    const desc = descInput.value.trim();
    const amount = Number(amountInput.value);

    if (desc && amount > 0) {
        expenses.push({ desc, amount });
        descInput.value = "";
        amountInput.value = "";
        renderExpenses();
    }
});

// Видалити витрату
function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
}

renderExpenses();
