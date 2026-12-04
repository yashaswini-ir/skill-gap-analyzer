
package com.skillgap.skillgapanalyzer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.entity.JobRoleSkill;
import com.skillgap.skillgapanalyzer.repository.JobRoleSkillRepository;

@Service
public class JobRoleSkillService {

    private final JobRoleSkillRepository jobRoleSkillRepository;

    public JobRoleSkillService(JobRoleSkillRepository jobRoleSkillRepository) {
        this.jobRoleSkillRepository = jobRoleSkillRepository;
    }

    public JobRoleSkill saveJobRoleSkill(JobRoleSkill jobRoleSkill) {
        return jobRoleSkillRepository.save(jobRoleSkill);
    }

    public List<JobRoleSkill> getAllJobRoleSkills() {
        return jobRoleSkillRepository.findAll();
    }
    public List<JobRoleSkill> getSkillsByJobRole(Long jobRoleId) {
    return jobRoleSkillRepository.findByJobRoleId(jobRoleId);
}
}

