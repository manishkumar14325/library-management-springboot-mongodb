package com.manish.LibraryManagement;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MemberService {
	@Autowired
	private MemberRepository memberRepository;

	public Member addMember(Member member) {
		return memberRepository.save(member);
	}

	public List<Member> getAllMember() {
		return memberRepository.findAll();
	}

	public Member getMemberById(String id) {
		return memberRepository.findById(id).orElse(null);
	}

	public Member updateMember(String id, Member updatedMember) {
		Member exsiting = getMemberById(id);
		if (exsiting == null) {
			return null;
		}
		exsiting.setEmail(updatedMember.getEmail());
		exsiting.setName(updatedMember.getName());
		exsiting.setPhone(updatedMember.getPhone());
		return memberRepository.save(exsiting);
	}

	public void MemberDelete(String id) {
		memberRepository.deleteById(id);
	}

}
