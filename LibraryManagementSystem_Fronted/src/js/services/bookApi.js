import api from "../config/apiConfig.js";

export async function addBook(book){
    const res = await api.post("/books", book);
    return res.data; // ✅ only data
}

export async function getAllBooks(){
    const res = await api.get("/books");
    return res.data; // ✅ backend response me array is inside data
}

export async function getIdByBook(id){
    const res = await api.get(`/books/${id}`);
    return res.data; // ✅ single book data
}

export async function deleteBook(id){
    const res = await api.delete(`/books/${id}`);
    return res.data; // ✅ optional
}

export async function updateBook(id, book){
    const res = await api.put(`/books/${id}`, book);
    return res.data; // ✅ optional
}
