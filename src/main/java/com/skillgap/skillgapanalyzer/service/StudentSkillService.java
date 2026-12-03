
package com.skillgap.skillgapanalyzer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.entity.StudentSkill;
import com.skillgap.skillgapanalyzer.repository.StudentSkillRepository;

@Service
public class StudentSkillService {

    private final StudentSkillRepository studentSkillRepository;

    public StudentSkillService(StudentSkillRepository studentSkillRepository) {
        this.studentSkillRepository = studentSkillRepository;
    }

    public StudentSkill saveStudentSkill(StudentSkill studentSkill) {
        return studentSkillRepository.save(studentSkill);
    }

    public List<StudentSkill> getAllStudentSkills() {
        return studentSkillRepository.findAll();
    }
}

