package com.manish.LibraryManagement;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = { "http://127.0.0.1:5500", "http://localhost:5500" })
public class UserController {

	@Autowired
	private UserService userService;

	@PostMapping("/signup")
	public ResponseEntity<String> signup(@RequestBody User user) {
		String result = userService.signupUser(user);
		if ("Email registered successfully".equals(result)) {
			return ResponseEntity.ok(result);
		} else if ("Email already registered".equals(result)) {
			return ResponseEntity.status(HttpStatus.CONFLICT).body(result);
		} else {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
		}
	}

	@PostMapping("/login")
	public ResponseEntity<String> login(@RequestBody Map<String, String> loginData) {
		String email = loginData.get("email");
		String password = loginData.get("password");

		String result = userService.loginUser(email, password);

		if ("Login Successfull".equals(result)) {
			return ResponseEntity.ok(result);
		} else if ("Invalid Credentials".equals(result) || "Email or Password missing".equals(result)) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(result);
		} else {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
		}
	}
}
