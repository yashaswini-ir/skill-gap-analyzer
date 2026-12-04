package com.skillgap.skillgapanalyzer.service;

import org.springframework.stereotype.Service;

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
}