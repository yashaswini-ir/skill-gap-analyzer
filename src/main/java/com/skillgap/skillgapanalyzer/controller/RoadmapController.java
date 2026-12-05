
package com.skillgap.skillgapanalyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.skillgap.skillgapanalyzer.dto.RoadmapResponse;
import com.skillgap.skillgapanalyzer.service.RoadmapService;

@RestController
@RequestMapping("/api/roadmap")
public class RoadmapController {

    private final RoadmapService roadmapService;

    public RoadmapController(RoadmapService roadmapService) {
        this.roadmapService = roadmapService;
    }

    @GetMapping
    public List<RoadmapResponse> getRoadmap(
            @RequestParam Long studentId,
            @RequestParam Long jobRoleId) {

        return roadmapService.generateRoadmap(
                studentId, jobRoleId);
    }
}

