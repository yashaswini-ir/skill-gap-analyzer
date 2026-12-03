
package com.skillgap.skillgapanalyzer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.entity.JobRole;
import com.skillgap.skillgapanalyzer.repository.JobRoleRepository;

@Service
public class JobRoleService {

    private final JobRoleRepository jobRoleRepository;

    public JobRoleService(JobRoleRepository jobRoleRepository) {
        this.jobRoleRepository = jobRoleRepository;
    }

    public JobRole saveJobRole(JobRole jobRole) {
        return jobRoleRepository.save(jobRole);
    }

    public List<JobRole> getAllJobRoles() {
        return jobRoleRepository.findAll();
    }
}
