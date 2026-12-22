
package com.skillgap.skillgapanalyzer.service;

import java.util.List;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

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
        Map<String, JobRole> uniqueRoles = new LinkedHashMap<>();
        for (JobRole role : jobRoleRepository.findAll(Sort.by(Sort.Direction.ASC, "id"))) {
            if (role.getRoleName() == null) {
                continue;
            }
            String key = role.getRoleName().trim().toLowerCase(Locale.ROOT);
            uniqueRoles.putIfAbsent(key, role);
        }
        return new ArrayList<>(uniqueRoles.values());
    }
}
