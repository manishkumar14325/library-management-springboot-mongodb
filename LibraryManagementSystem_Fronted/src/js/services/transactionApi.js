import api from "../config/apiConfig.js";
export async function issueTransaction(bookId, memberId) {
    const res = await api.post("/transactions/issue", {
        bookId,
        memberId
    });
    return res.data; // TransactionResponse
}

// ===== GET ALL TRANSACTIONS =====
export async function getAllTransactions() {
    const res = await api.get("/transactions");
    return res.data; // List<Transaction>
}

// ===== RETURN BOOK =====
export async function returnTransaction(id) {
    const res = await api.put(`/transactions/return/${id}`);
    return res.data; // updated Transaction
}

// ===== DELETE TRANSACTION =====
export async function deleteTransaction(id) {
    const res = await api.delete(`/transactions/${id}`);
    return res.data; // "Transaction deleted successfully"
}