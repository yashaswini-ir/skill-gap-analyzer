
package com.skillgap.skillgapanalyzer.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.dto.SkillGapResponse;
import com.skillgap.skillgapanalyzer.entity.JobRoleSkill;
import com.skillgap.skillgapanalyzer.entity.Skill;
import com.skillgap.skillgapanalyzer.entity.StudentSkill;
import com.skillgap.skillgapanalyzer.repository.JobRoleSkillRepository;
import com.skillgap.skillgapanalyzer.repository.SkillRepository;
import com.skillgap.skillgapanalyzer.repository.StudentSkillRepository;

@Service
public class SkillGapService {

    private final JobRoleSkillRepository jobRoleSkillRepository;
    private final StudentSkillRepository studentSkillRepository;
    private final SkillRepository skillRepository;

    public SkillGapService(
            JobRoleSkillRepository jobRoleSkillRepository,
            StudentSkillRepository studentSkillRepository,
            SkillRepository skillRepository) {

        this.jobRoleSkillRepository = jobRoleSkillRepository;
        this.studentSkillRepository = studentSkillRepository;
        this.skillRepository = skillRepository;
    }

    // Analyze student's skill gaps
    public List<SkillGapResponse> analyzeSkillGap(
            Long studentId, Long jobRoleId) {

        List<JobRoleSkill> requiredSkills =
                jobRoleSkillRepository.findByJobRoleId(jobRoleId);

        List<StudentSkill> studentSkills =
                studentSkillRepository.findByStudentId(studentId);

        List<SkillGapResponse> result = new ArrayList<>();

        for (JobRoleSkill required : requiredSkills) {

            Long skillId = required.getSkillId();

            Skill skill = skillRepository.findById(skillId).orElse(null);

            if (skill == null) {
                continue;
            }

            Integer requiredLevel = required.getRequiredLevel();
            Integer studentLevel = null;

            for (StudentSkill studentSkill : studentSkills) {

                if (studentSkill.getSkillId().equals(skillId)) {
                    studentLevel = studentSkill.getProficiencyLevel();
                    break;
                }
            }

            String status;

            if (studentLevel == null) {
                status = "Missing";
            } else if (requiredLevel != null
                    && studentLevel < requiredLevel) {
                status = "Needs Improvement";
            } else {
                status = "Matched";
            }

            result.add(new SkillGapResponse(
                    skill.getSkillName(),
                    requiredLevel,
                    studentLevel,
                    status
            ));
        }

        return result;
    }

    // Calculate overall job readiness
    public Double calculateReadiness(Long studentId, Long jobRoleId) {

        List<JobRoleSkill> requiredSkills =
                jobRoleSkillRepository.findByJobRoleId(jobRoleId);

        List<StudentSkill> studentSkills =
                studentSkillRepository.findByStudentId(studentId);

        if (requiredSkills.isEmpty()) {
            return 0.0;
        }

        double totalRequired = 0;
        double totalAchieved = 0;

        for (JobRoleSkill required : requiredSkills) {

            Integer requiredLevel = required.getRequiredLevel();

            if (requiredLevel == null || requiredLevel <= 0) {
                continue;
            }

            totalRequired += requiredLevel;

            for (StudentSkill student : studentSkills) {

                if (required.getSkillId().equals(student.getSkillId())) {

                    Integer studentLevel = student.getProficiencyLevel();

                    if (studentLevel != null) {
                        totalAchieved += Math.min(
                                studentLevel, requiredLevel);
                    }

                    break;
                }
            }
        }

        if (totalRequired == 0) {
            return 0.0;
        }

        return Math.round(
                (totalAchieved / totalRequired) * 10000.0
        ) / 100.0;
    }
}
