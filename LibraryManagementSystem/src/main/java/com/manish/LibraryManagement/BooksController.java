package com.manish.LibraryManagement;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/books")
public class BooksController {

	@Autowired
	private BooksService booksService;

	@PostMapping
	public Books addBook(@RequestBody Books books) {
		return booksService.addBook(books);
	}

	@GetMapping
	public List<Books> getAllBooks() {
		return booksService.getAllBooks();
	}

	@GetMapping("/{id}")
	public Books getBookById(@PathVariable String id) {
		return booksService.getBookById(id);
	}

	@DeleteMapping("/{id}")
	public void deleteBook(@PathVariable String id) {
		booksService.deleteBook(id);
	}

	@PutMapping("/{id}")
	public Books updateBooks(@PathVariable String id, @RequestBody Books books) {
		return booksService.updateBooks(id, books);
	}

}
