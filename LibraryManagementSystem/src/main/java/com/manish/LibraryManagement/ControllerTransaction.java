package com.manish.LibraryManagement;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/transactions")
public class ControllerTransaction {

	private final TransactionService transactionService;

	// ===== Constructor Injection =====
	public ControllerTransaction(TransactionService transactionService) {
		this.transactionService = transactionService;
	}

	// ================= ISSUE BOOK =================
	@PostMapping("/issue")
	public ResponseEntity<TransactionResponse> issueBook(@RequestBody Transaction req) {

		TransactionResponse response = transactionService.issueBook(req.getBookId(), req.getMemberId());

		return new ResponseEntity<>(response, HttpStatus.CREATED);
	}

	// ================= GET ALL =================
	@GetMapping
	public ResponseEntity<List<Transaction>> getAllTransactions() {
		return ResponseEntity.ok(transactionService.getAllTransactions());
	}

	// ================= GET BY ID =================
	@GetMapping("/{id}")
	public ResponseEntity<Transaction> getTransactionById(@PathVariable String id) {
		return ResponseEntity.ok(transactionService.getTransactionById(id));
	}

	// ================= RETURN BOOK =================
	@PutMapping("/return/{id}")
	public ResponseEntity<Transaction> returnBook(@PathVariable String id) {
		return ResponseEntity.ok(transactionService.returnBook(id));
	}

	// ================= DELETE =================
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteTransaction(@PathVariable String id) {
		transactionService.deleteTransaction(id);
		return ResponseEntity.ok("Transaction deleted successfully");
	}
}
