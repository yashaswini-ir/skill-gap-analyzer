
package com.skillgap.skillgapanalyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.skillgap.skillgapanalyzer.dto.SkillGapResponse;
import com.skillgap.skillgapanalyzer.service.SkillGapService;

@RestController
@RequestMapping("/api/skill-gap")
public class SkillGapController {

    private final SkillGapService skillGapService;

    public SkillGapController(SkillGapService skillGapService) {
        this.skillGapService = skillGapService;
    }

    @GetMapping
    public List<SkillGapResponse> analyzeSkillGap(
            @RequestParam Long studentId,
            @RequestParam Long jobRoleId) {

        return skillGapService.analyzeSkillGap(
                studentId, jobRoleId);
    }
}
