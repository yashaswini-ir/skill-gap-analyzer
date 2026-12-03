
package com.skillgap.skillgapanalyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.skillgap.skillgapanalyzer.entity.JobRole;
import com.skillgap.skillgapanalyzer.service.JobRoleService;

@RestController
@RequestMapping("/api/job-roles")
public class JobRoleController {

    private final JobRoleService jobRoleService;

    public JobRoleController(JobRoleService jobRoleService) {
        this.jobRoleService = jobRoleService;
    }

    @PostMapping
    public JobRole addJobRole(@RequestBody JobRole jobRole) {
        return jobRoleService.saveJobRole(jobRole);
    }

    @GetMapping
    public List<JobRole> getAllJobRoles() {
        return jobRoleService.getAllJobRoles();
    }
}
