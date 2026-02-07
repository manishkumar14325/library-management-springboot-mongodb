package com.manish.LibraryManagement;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BooksService {

	@Autowired
	private BooksRepository booksRepository;

	public Books addBook(Books books) {
		return booksRepository.save(books);

	}

	public List<Books> getAllBooks() {
		return booksRepository.findAll();
	}

	public Books getBookById(String id) {
		return booksRepository.findById(id).orElse(null);
	}

	public Books updateBooks(String id, Books updatedBook) {
		Books existing = getBookById(id);
		if (existing == null) {
			return null;
		}
		existing.setTitle(updatedBook.getTitle());
		existing.setAuthor(updatedBook.getAuthor());
		existing.setIsbn(updatedBook.getIsbn());
		existing.setCopiesAvailable(updatedBook.getCopiesAvailable());
		return booksRepository.save(existing);
	}

	public void deleteBook(String id) {
		booksRepository.deleteById(id);
	}

}
