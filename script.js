// 1. GET FINANCIAL ELEMENTS
let balanceElement = document.getElementById("balance");
let incomeElement = document.getElementById("income");
let expensesElement = document.getElementById("expenses");

// 2. GET FORM ELEMENTS
let descriptionInput = document.getElementById("description");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("type");
let categoryInput = document.getElementById("category");
let addButton = document.getElementById("add-button");
let transactionList = document.getElementById("transaction-list");

// 3. LOAD SAVED TRANSACTIONS
let transactions = JSON.parse(
    localStorage.getItem("myFinanceTransactions")
) || [];

// 4. DISPLAY FINANCIAL SUMMARY
function updateSummary() {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }
    });

    let totalBalance = totalIncome - totalExpenses;

    balanceElement.textContent = "₦" + totalBalance.toLocaleString();
    incomeElement.textContent = "₦" + totalIncome.toLocaleString();
    expensesElement.textContent = "₦" + totalExpenses.toLocaleString();
}

// 5. DISPLAY TRANSACTIONS
let filterInput = document.getElementById("filter-type");
function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = `
            <p class="empty-message">
                No transactions yet. Start by adding your income
                and expenses.
            </p>
        `;
        return;
    }

    let filteredTransactions = transactions.filter(function(transaction) {
    return filterInput.value === "all" ||
           transaction.type === filterInput.value;
    });
    if (filteredTransactions.length === 0) {
        transactionList.innerHTML = `
            <p class="empty-message">
                No ${filterInput.value} transactions found.
            </p>
        `;
        return;
    }

    filteredTransactions.forEach(function(transaction) {
        let newTransaction = document.createElement("div");
        newTransaction.classList.add("transaction-item");

        let transactionName = document.createElement("h3");
        transactionName.textContent = transaction.description;

        let transactionType = document.createElement("p");
        transactionType.textContent = transaction.type;
        transactionType.classList.add("transaction-type", transaction.type);

        let transactionDate = document.createElement("small");
        transactionDate.textContent = transaction.date;

        let transactionCategory = document.createElement("small");
        transactionCategory.textContent = transaction.category || "Other";

        let transactionAmount = document.createElement("strong");
        transactionAmount.textContent = "₦" + transaction.amount.toLocaleString();

        let transactionDetails = document.createElement("div");
        transactionDetails.classList.add("transaction-details");

        transactionDetails.appendChild(transactionName);
        transactionDetails.appendChild(transactionType);
        transactionDetails.appendChild(transactionDate);
        transactionDetails.appendChild(transactionCategory);

      let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function () {
            let confirmDelete = confirm("Are you sure you want to delete this transaction?");
            if (!confirmDelete) {
                return;
        }
        transactions = transactions.filter(function(item) {
        return item !== transaction;
    });

    saveTransactions();
    updateSummary();
    displayTransactions();
});

newTransaction.appendChild(transactionDetails);
newTransaction.appendChild(transactionAmount);
newTransaction.appendChild(deleteButton);
        transactionList.prepend(newTransaction);
    });
}
filterInput.addEventListener("change", displayTransactions);

// 6. SAVE TRANSACTIONS
function saveTransactions() {
    localStorage.setItem(
        "myFinanceTransactions",
        JSON.stringify(transactions)
    );
}

// 7. ADD NEW TRANSACTION
addButton.addEventListener("click", function() {
    let description = descriptionInput.value.trim();
    let amount = Number(amountInput.value);
    let type = typeInput.value;
    let category = categoryInput.value;

    if (description === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a description and a valid amount.");
        return;
    }

    let newTransaction = {
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(newTransaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    descriptionInput.value = "";
    amountInput.value = "";
});

// 8. DISPLAY SAVED INFORMATION WHEN WEBSITE OPENS
updateSummary();
displayTransactions();