package com.manish.LibraryManagement;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

@Service
public class UserService {

	@Autowired
	private UserRepository userRepository;

	public String signupUser(User user) {
		if (user.getEmail() == null || user.getEmail().isEmpty()) {
			return "Email is required";
		}

		try {
			userRepository.save(user); // unique index will prevent duplicate
			return "Email registered successfully";
		} catch (DuplicateKeyException e) {
			return "Email already registered";
		} catch (Exception e) {
			e.printStackTrace();
			return "Internal Server Error";
		}
	}

	public String loginUser(String email, String password) {
		if (email == null || email.isEmpty() || password == null || password.isEmpty()) {
			return "Email or Password missing";
		}

		try {
			return userRepository.findByEmail(email)
					.filter(user -> user.getPassword() != null && user.getPassword().equals(password))
					.map(user -> "Login Successfull").orElse("Invalid Credentials");
		} catch (Exception e) {
			e.printStackTrace();
			return "Internal Server Error";
		}
	}
}
