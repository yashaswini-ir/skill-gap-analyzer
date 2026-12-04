
package com.skillgap.skillgapanalyzer.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.skillgap.skillgapanalyzer.dto.JobReadinessResponse;
import com.skillgap.skillgapanalyzer.service.SkillGapService;

@RestController
@RequestMapping("/api/job-readiness")
public class JobReadinessController {

    private final SkillGapService skillGapService;

    public JobReadinessController(SkillGapService skillGapService) {
        this.skillGapService = skillGapService;
    }

    @GetMapping
    public JobReadinessResponse getJobReadiness(
            @RequestParam Long studentId,
            @RequestParam Long jobRoleId) {

        Double percentage =
                skillGapService.calculateReadiness(studentId, jobRoleId);

        return new JobReadinessResponse(
                studentId,
                jobRoleId,
                percentage
        );
    }
}


