let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;
let chart;

// DOM Elements
const form = document.getElementById("expenseForm");
const table = document.getElementById("expenseTable");
const summaryList = document.getElementById("summaryList");

// Form Submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (editId) {
        expenses = expenses.map(exp =>
            exp.id === editId ? { id: editId, amount, category, date } : exp
        );
        editId = null;
    } else {
        expenses.push({
            id: Date.now(),
            amount,
            category,
            date
        });
    }

    localStorage.setItem("expenses", JSON.stringify(expenses));
    form.reset();
    displayExpenses();
    updateSummary();
    updateChart();
});

// Display Expenses
function displayExpenses() {
    table.innerHTML = "";

    expenses.forEach(exp => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>₹${exp.amount}</td>
            <td>${exp.category}</td>
            <td>${exp.date}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editExpense(${exp.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteExpense(${exp.id})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// Delete Expense
function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
    updateSummary();
    updateChart();
}

// Edit Expense
function editExpense(id) {
    const exp = expenses.find(e => e.id === id);

    document.getElementById("amount").value = exp.amount;
    document.getElementById("category").value = exp.category;
    document.getElementById("date").value = exp.date;

    editId = id;
}

// Summary
function updateSummary() {
    summaryList.innerHTML = "";
    const summary = {};

    expenses.forEach(exp => {
        summary[exp.category] = (summary[exp.category] || 0) + Number(exp.amount);
    });

    for (let cat in summary) {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${cat}: ₹${summary[cat]}`;
        summaryList.appendChild(li);
    }
}

// Chart
function updateChart() {
    const categories = {};
    expenses.forEach(exp => {
        categories[exp.category] = (categories[exp.category] || 0) + Number(exp.amount);
    });

    const data = {
        labels: Object.keys(categories),
        datasets: [{
            data: Object.values(categories)
        }]
    };

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("expenseChart"), {
        type: "pie",
        data: data
    });
}

// Initial Load
displayExpenses();
updateSummary();
updateChart();
