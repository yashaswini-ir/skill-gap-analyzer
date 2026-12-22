
package com.skillgap.skillgapanalyzer.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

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
        Map<Long, StudentSkill> latestSkillById = latestSkillById(studentSkills);

        List<SkillGapResponse> result = new ArrayList<>();

        for (JobRoleSkill required : requiredSkills) {

            Long skillId = required.getSkillId();

            Skill skill = skillRepository.findById(skillId).orElse(null);

            if (skill == null) {
                continue;
            }

            Integer requiredLevel = required.getRequiredLevel();
            StudentSkill assessed = latestSkillById.get(skillId);
            Integer studentLevel = assessed == null
                    || assessed.getProficiencyLevel() == null
                    ? null
                    : clampLevel(assessed.getProficiencyLevel());

            String status;

            if (studentLevel == null || studentLevel == 0) {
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
        Map<Long, StudentSkill> latestSkillById = latestSkillById(studentSkills);

        if (requiredSkills.isEmpty()) {
            return 0.0;
        }

        double totalRequired = 0;
        double totalAchieved = 0;

        for (JobRoleSkill required : requiredSkills) {

            Integer requiredLevel = required.getRequiredLevel();

            if (requiredLevel == null || requiredLevel <= 0 || required.getSkillId() == null) {
                continue;
            }

            int targetLevel = clampLevel(requiredLevel);
            if (targetLevel == 0) {
                continue;
            }
            totalRequired += targetLevel;

            StudentSkill assessed = latestSkillById.get(required.getSkillId());
            if (assessed != null && assessed.getProficiencyLevel() != null) {
                totalAchieved += Math.min(
                        clampLevel(assessed.getProficiencyLevel()), targetLevel);
            }
        }

        if (totalRequired == 0) {
            return 0.0;
        }

        return Math.round(
                (totalAchieved / totalRequired) * 10000.0
        ) / 100.0;
    }

    private Map<Long, StudentSkill> latestSkillById(List<StudentSkill> studentSkills) {
        Map<Long, StudentSkill> latest = new HashMap<>();
        for (StudentSkill candidate : studentSkills) {
            if (candidate.getSkillId() == null) {
                continue;
            }
            latest.merge(candidate.getSkillId(), candidate, (existing, incoming) -> {
                Long existingId = existing.getId();
                Long incomingId = incoming.getId();
                if (existingId == null) return incoming;
                if (incomingId == null) return existing;
                return incomingId > existingId ? incoming : existing;
            });
        }
        return latest;
    }

    private int clampLevel(Integer level) {
        return Math.max(0, Math.min(5, level));
    }
}
