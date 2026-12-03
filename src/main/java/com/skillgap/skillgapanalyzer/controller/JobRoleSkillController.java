
package com.skillgap.skillgapanalyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.skillgap.skillgapanalyzer.entity.JobRoleSkill;
import com.skillgap.skillgapanalyzer.service.JobRoleSkillService;

@RestController
@RequestMapping("/api/job-role-skills")
public class JobRoleSkillController {

    private final JobRoleSkillService jobRoleSkillService;

    public JobRoleSkillController(JobRoleSkillService jobRoleSkillService) {
        this.jobRoleSkillService = jobRoleSkillService;
    }

    @PostMapping
    public JobRoleSkill addJobRoleSkill(@RequestBody JobRoleSkill jobRoleSkill) {
        return jobRoleSkillService.saveJobRoleSkill(jobRoleSkill);
    }

    @GetMapping
    public List<JobRoleSkill> getAllJobRoleSkills() {
        return jobRoleSkillService.getAllJobRoleSkills();
    }
}

