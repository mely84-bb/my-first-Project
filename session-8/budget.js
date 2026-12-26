let transactions = [
    {
        id: 1,
        title: "Freelance Design",
        amount: 450,
        type: "income",
        category: "work"
    },
    {
        id: 2,
        title: "Groceries",
        amount: 80,
        type: "expense",
        category: "food"
    },
    {
        id: 3,
        title: "Online Shopping",
        amount: 120,
        type: "expense",
        category: "shopping"
    }
];

const transactionForm = document.querySelector("#transaction-form");
const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");

const totalIncomeElement = document.querySelector("#total-income");
const totalExpensesElement = document.querySelector("#total-expenses");
const netBalanceElement = document.querySelector("#net-balance");

const transactionList = document.querySelector("#transaction-list");
const emptyMessage = document.querySelector("#empty-message");


function calculateTotals() {

    const totalIncome = transactions.reduce((sum, transaction) => {
        return transaction.type === "income"
            ? sum + transaction.amount
            : sum;
    }, 0);

    const totalExpenses = transactions.reduce((sum, transaction) => {
        return transaction.type === "expense"
            ? sum + transaction.amount
            : sum;
    }, 0);

    const netBalance = totalIncome - totalExpenses;

    return {
        totalIncome,
        totalExpenses,
        netBalance
    };
}


function updateSummary() {

    const totals = calculateTotals();

    totalIncomeElement.textContent =
        `$${totals.totalIncome.toFixed(2)}`;

    totalExpensesElement.textContent =
        `$${totals.totalExpenses.toFixed(2)}`;

    netBalanceElement.textContent =
        `$${totals.netBalance.toFixed(2)}`;

    netBalanceElement.classList.remove(
        "positive",
        "negative",
        "neutral"
    );

    if (totals.netBalance > 0) {
        netBalanceElement.classList.add("positive");
    } else if (totals.netBalance < 0) {
        netBalanceElement.classList.add("negative");
    } else {
        netBalanceElement.classList.add("neutral");
    }
}


function renderTransactions() {

    transactionList.innerHTML = "";

    emptyMessage.hidden = transactions.length !== 0;

    transactions.forEach(transaction => {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = transaction.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;

        typeCell.classList.add(
            transaction.type === "income"
                ? "type-income"
                : "type-expense"
        );

        const amountCell = document.createElement("td");

        const sign = transaction.type === "income" ? "+" : "-";

        amountCell.textContent =
            `${sign}$${transaction.amount.toFixed(2)}`;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.dataset.id = transaction.id;

        actionCell.appendChild(deleteButton);

        row.appendChild(titleCell);
        row.appendChild(categoryCell);
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        transactionList.appendChild(row);
    });
}


transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (!title) {
        alert("Please enter a transaction title.");
        return;
    }

    if (isNaN(amount) || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid amount greater than zero.");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(newTransaction);

    transactionForm.reset();

    renderTransactions();
    updateSummary();
});

transactionList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const transactionId = Number(event.target.dataset.id);

        transactions = transactions.filter(transaction => {
            return transaction.id !== transactionId;
        });

        renderTransactions();
        updateSummary();
    }
});


renderTransactions();
updateSummary();
