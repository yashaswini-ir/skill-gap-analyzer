package com.skillgap.skillgapanalyzer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillgap.skillgapanalyzer.entity.StudentSkill;

public interface StudentSkillRepository extends JpaRepository<StudentSkill, Long> {

    List<StudentSkill> findByStudentId(Long studentId);

    List<StudentSkill> findByStudentIdAndSkillIdOrderByIdDesc(
            Long studentId, Long skillId);

}
