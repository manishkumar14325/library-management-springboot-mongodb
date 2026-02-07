package com.manish.LibraryManagement;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class TransactionService {

	private final TransactionRepository transactionRepository;
	private final BooksRepository booksRepository;
	private final MemberRepository memberRepository;

	public TransactionService(TransactionRepository transactionRepository, BooksRepository booksRepository,
			MemberRepository memberRepository) {
		this.transactionRepository = transactionRepository;
		this.booksRepository = booksRepository;
		this.memberRepository = memberRepository;
	}

	// ================= ISSUE BOOK =================
	public TransactionResponse issueBook(String bookId, String memberId) {

		Books book = booksRepository.findById(bookId).orElseThrow(() -> new RuntimeException("Book not found"));

		Member member = memberRepository.findById(memberId).orElseThrow(() -> new RuntimeException("Member not found"));

		// Only ONE active issue allowed per book
		boolean alreadyIssued = transactionRepository.existsByBookIdAndReturnedFalse(bookId);
		if (alreadyIssued) {
			throw new RuntimeException("Book already issued");
		}

		Transaction transaction = new Transaction();
		transaction.setBookId(bookId);
		transaction.setMemberId(memberId);
		transaction.setIssueDate(LocalDate.now());
		transaction.setReturned(false);

		Transaction savedTransaction = transactionRepository.save(transaction);

		TransactionResponse response = new TransactionResponse();
		response.setTransaction(savedTransaction);
		response.setBooks(book);
		response.setMember(member);

		return response;
	}

	// ================= GET ALL =================
	public List<Transaction> getAllTransactions() {
		return transactionRepository.findAll();
	}

	// ================= GET BY ID =================
	public Transaction getTransactionById(String id) {
		return transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaction not found"));
	}

	// ================= RETURN BOOK =================
	public Transaction returnBook(String id) {

		Transaction transaction = getTransactionById(id);

		if (transaction.isReturned()) {
			throw new RuntimeException("Book already returned");
		}

		transaction.setReturnDate(LocalDate.now());
		transaction.setReturned(true);

		return transactionRepository.save(transaction);
	}

	// ================= DELETE =================
	public void deleteTransaction(String id) {

		Transaction transaction = getTransactionById(id);

		if (!transaction.isReturned()) {
			throw new RuntimeException("Cannot delete active transaction");
		}

		transactionRepository.deleteById(id);
	}
}
