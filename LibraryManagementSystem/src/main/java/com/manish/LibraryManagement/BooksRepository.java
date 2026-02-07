package com.manish.LibraryManagement;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BooksRepository extends MongoRepository<Books, String> {
	Optional<Books> findByisbn(String isbn);

}
