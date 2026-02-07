import { addBook, getAllBooks, getIdByBook, deleteBook, updateBook } from "../services/bookApi.js";

export function bookPage() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first 🔐");
    window.location.replace("index.html");
    return;
}

    // HTML elements
    const form = document.querySelector("form");
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.querySelector(".search-container button[type='submit']");
    const loadAllBtn = document.getElementById("loadAllBtn");
    const tableBody = document.querySelector("#bookId tbody");
    let booksVisible = false;

    if (!form || !tableBody) return;

    // ===== ADD / UPDATE BOOK =====
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const book = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            isbn: document.getElementById("isbn").value,
            copiesAvailable: Number(document.getElementById("copiesAvailable").value)
        };

        try {
            const updateId = form.dataset.updateId;

            if (updateId) {
                await updateBook(updateId, book);
                alert("Book updated successfully!");
                delete form.dataset.updateId;
            } else {
                await addBook(book);
                alert("Book added successfully!");
            }

            form.reset();
            loadBooks();
        } catch (err) {
            console.error(err);
            alert("Error!");
        }
    });

    // ===== SEARCH BOOK BY ID =====
    searchBtn.addEventListener("click", async (e) => {
        e.preventDefault(); // prevent form submission
        const id = searchInput.value.trim();
        if (!id) return alert("Please enter Book ID!");

        try {
            const book = await getIdByBook(id);
            renderTable([book]); // single book as array
        } catch (err) {
            console.error(err);
            alert("Book not found!");
        }
    });

    loadAllBtn.addEventListener("click", async () => {
    try {
        if (!booksVisible) {
            const books = await getAllBooks();
            renderTable(books);
            booksVisible = true;
            loadAllBtn.textContent = "Hide Books"; // optional, button text change
        } else {
            tableBody.innerHTML = ""; // table clear kardo
            booksVisible = false;
            loadAllBtn.textContent = "Load All Books"; // original text
        }
    } catch (err) {
        console.error(err);
    }
});

    // ===== RENDER TABLE =====
    function renderTable(books) {
        tableBody.innerHTML = "";

        books.forEach((book) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.isbn}</td>
                <td>${book.copiesAvailable}</td>
                <td>
                    <button class="update-btn">Update</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;

            // Delete button
            row.querySelector(".delete-btn").addEventListener("click", async () => {
                await deleteBook(book.id || book._id);
                loadBooks();
            });

            // Update button
            row.querySelector(".update-btn").addEventListener("click", () => {
                document.getElementById("title").value = book.title;
                document.getElementById("author").value = book.author;
                document.getElementById("isbn").value = book.isbn;
                document.getElementById("copiesAvailable").value = book.copiesAvailable;

                form.dataset.updateId = book.id || book._id;
            });

            tableBody.appendChild(row);
        });
    }

    // ===== INITIAL LOAD =====
    loadBooks();
}
