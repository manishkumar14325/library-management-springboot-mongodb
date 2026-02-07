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
@RequestMapping("/api/member")
public class MemberController {
	@Autowired
	private MemberService memberService;

	@PostMapping
	public Member addMember(@RequestBody Member member) {
		return memberService.addMember(member);
	}

	@GetMapping
	public List<Member> getAllMember() {
		return memberService.getAllMember();
	}

	@GetMapping("/{id}")
	public Member getMemberById(@PathVariable String id) {
		return memberService.getMemberById(id);
	}

	@PutMapping("/{id}")
	public Member updateMember(@PathVariable String id, @RequestBody Member member) {
		return memberService.updateMember(id, member);
	}

	@DeleteMapping("/{id}")
	public void MemberDelete(@PathVariable String id) {
		memberService.MemberDelete(id);
	}

}
