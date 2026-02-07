package com.manish.LibraryManagement;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface MemberRepository extends MongoRepository<Member, String> {

	@Override
	Optional<Member> findById(String id);

}
