package com.manish.LibraryManagement;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionRepository extends MongoRepository<Transaction, String> {

	boolean existsByBookIdAndReturnedFalse(String bookId);
}
