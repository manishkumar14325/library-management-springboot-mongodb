import {
    issueTransaction,
    getAllTransactions,
    returnTransaction,
    deleteTransaction,
} from "../services/transactionApi.js";
import {getAllBooks} from "../services/bookApi.js";
import {getAllMember} from "../services/memberApi.js"
export async function initTransactionPage() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first 🔐");
    window.location.replace("index.html");
    return;
}



    // ===== HTML ELEMENTS =====
    const form = document.getElementById("transactionForm");
    if (!form) return;

    const bookSelect = document.getElementById("bookSelect");
    const memberSelect = document.getElementById("memberSelect");
    const tableBody = document.getElementById("transactionTable");
    const message = document.getElementById("message");

    let transactionsCache = [];

    // ===== LOAD BOOKS & MEMBERS =====
    async function loadDropdowns() {
        try {
            const books = await getAllBooks();
            const members = await getAllMember();

            bookSelect.innerHTML = `<option value="">Select Book</option>`;
            books.forEach(book => {
                const option = document.createElement("option");
                option.value = book.id;
                option.textContent = book.title;
                bookSelect.appendChild(option);
            });

            memberSelect.innerHTML = `<option value="">Select Member</option>`;
            members.forEach(member => {
                const option = document.createElement("option");
                option.value = member.id;
                option.textContent = member.name;
                memberSelect.appendChild(option);
            });
        } catch (err) {
            showMessage("Failed to load books or members", "red");
            console.error(err);
        }
    }

    await loadDropdowns();

    // ===== ISSUE BOOK =====
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const bookId = bookSelect.value;
        const memberId = memberSelect.value;

        if (!bookId || !memberId) {
            showMessage("Please select both Book and Member", "red");
            return;
        }

        try {
            await issueTransaction(bookId, memberId);
            showMessage("Book issued successfully!", "green");
            form.reset();
            await loadTransactions();
        } catch (err) {
            showMessage("Failed to issue book", "red");
            console.error(err);
        }
    });

    // ===== LOAD TRANSACTIONS ON PAGE LOAD =====
    await loadTransactions();

    async function loadTransactions() {
        try {
            transactionsCache = await getAllTransactions();
            renderTable(transactionsCache);
        } catch (err) {
            showMessage("Failed to load transactions", "red");
            console.error(err);
        }
    }

    // ===== RENDER TABLE =====
    function renderTable(transactions) {
    tableBody.innerHTML = "";

    transactions.forEach(tx => {
        // **Derive status based on returnDate**
        const isReturned = !!tx.returnDate;
        const statusText = isReturned ? "RETURNED" : "ISSUED";
        const returnDate = tx.returnDate || "-";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${tx.id}</td>
            <td>${tx.bookId}</td>
            <td>${tx.memberId}</td>
            <td>${tx.issueDate}</td>
            <td>${returnDate}</td>
            <td class="${isReturned ? "status-returned" : "status-issued"}">
                ${statusText}
            </td>
            <td>
                ${!isReturned 
                    ? `<button class="action-btn return-btn" data-id="${tx.id}">Return</button>` 
                    : ""}
                <button class="action-btn delete-btn" data-id="${tx.id}">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    attachActions();
}

    // ===== RETURN & DELETE ACTIONS =====
    function attachActions() {

        // RETURN BOOK
        document.querySelectorAll(".return-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;
                if (!confirm("Return this book?")) return;

                try {
                    await returnTransaction(id);
                    showMessage("Book returned successfully", "green");
                    await loadTransactions();
                } catch (err) {
                    showMessage("Failed to return book", "red");
                    console.error(err);
                }
            });
        });

        // DELETE TRANSACTION
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;
                if (!confirm("Are you sure you want to delete this transaction?")) return;

                try {
                    await deleteTransaction(id);
                    showMessage("Transaction deleted successfully", "green");
                    await loadTransactions();
                } catch (err) {
                    showMessage("Failed to delete transaction", "red");
                    console.error(err);
                }
            });
        });
    }

    // ===== MESSAGE HELPER =====
    function showMessage(text, color) {
        message.textContent = text;
        message.style.color = color;
        setTimeout(() => (message.textContent = ""), 3000);
    }
}
