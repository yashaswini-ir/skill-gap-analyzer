
package com.skillgap.skillgapanalyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.skillgap.skillgapanalyzer.entity.StudentSkill;
import com.skillgap.skillgapanalyzer.service.StudentSkillService;

@RestController
@RequestMapping("/api/student-skills")
public class StudentSkillController {

    private final StudentSkillService studentSkillService;

    public StudentSkillController(StudentSkillService studentSkillService) {
        this.studentSkillService = studentSkillService;
    }

    @PostMapping
    public StudentSkill addStudentSkill(@RequestBody StudentSkill studentSkill) {
        return studentSkillService.saveStudentSkill(studentSkill);
    }

    @GetMapping
    public List<StudentSkill> getAllStudentSkills() {
        return studentSkillService.getAllStudentSkills();
    }
}


