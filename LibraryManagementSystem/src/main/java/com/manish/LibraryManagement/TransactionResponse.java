package com.manish.LibraryManagement;

public class TransactionResponse {

	private Transaction transaction;
	private Books books;
	private Member member;

	public void setTransaction(Transaction transaction) {
		this.transaction = transaction;
	}

	public Transaction getTransaction() {
		return transaction;
	}

	public void setBooks(Books books) {
		this.books = books;
	}

	public Books getBooks() {
		return books;
	}

	public void setMember(Member member) {
		this.member = member;
	}

	public Member getMember() {
		return member;
	}

}
