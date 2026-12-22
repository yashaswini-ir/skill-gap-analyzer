
package com.skillgap.skillgapanalyzer.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.skillgap.skillgapanalyzer.entity.StudentSkill;
import com.skillgap.skillgapanalyzer.repository.StudentSkillRepository;

@Service
public class StudentSkillService {

    private final StudentSkillRepository studentSkillRepository;

    public StudentSkillService(StudentSkillRepository studentSkillRepository) {
        this.studentSkillRepository = studentSkillRepository;
    }

    public StudentSkill saveStudentSkill(StudentSkill studentSkill) {
        if (studentSkill == null
                || studentSkill.getStudentId() == null
                || studentSkill.getSkillId() == null
                || studentSkill.getProficiencyLevel() == null
                || studentSkill.getProficiencyLevel() < 0
                || studentSkill.getProficiencyLevel() > 5) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Student, skill, and a proficiency level from 0 to 5 are required.");
        }

        List<StudentSkill> existing = studentSkillRepository
                .findByStudentIdAndSkillIdOrderByIdDesc(
                        studentSkill.getStudentId(), studentSkill.getSkillId());
        if (!existing.isEmpty()) {
            StudentSkill latest = existing.get(0);
            latest.setProficiencyLevel(studentSkill.getProficiencyLevel());
            return studentSkillRepository.save(latest);
        }
        return studentSkillRepository.save(studentSkill);
    }

    public List<StudentSkill> getAllStudentSkills() {
        return studentSkillRepository.findAll();
    }
}
