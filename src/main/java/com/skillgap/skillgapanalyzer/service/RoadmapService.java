
package com.skillgap.skillgapanalyzer.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.dto.RoadmapResponse;
import com.skillgap.skillgapanalyzer.dto.SkillGapResponse;

@Service
public class RoadmapService {

    private final SkillGapService skillGapService;

    public RoadmapService(SkillGapService skillGapService) {
        this.skillGapService = skillGapService;
    }

    public List<RoadmapResponse> generateRoadmap(
            Long studentId, Long jobRoleId) {

        List<SkillGapResponse> skillGaps =
                skillGapService.analyzeSkillGap(studentId, jobRoleId);

        List<RoadmapResponse> roadmap = new ArrayList<>();

        for (SkillGapResponse gap : skillGaps) {

            String recommendation;

            if ("Missing".equals(gap.getStatus())) {
                recommendation = "Start learning " + gap.getSkillName()
                        + " from the basics and practise simple projects.";

            } else if ("Needs Improvement".equals(gap.getStatus())) {
                recommendation = "Improve your " + gap.getSkillName()
                        + " skills through regular practice and projects.";

            } else {
                recommendation = "Your " + gap.getSkillName()
                        + " skill meets the required level. Continue practising.";
            }

            roadmap.add(new RoadmapResponse(
                    gap.getSkillName(),
                    gap.getStatus(),
                    recommendation
            ));
        }

        return roadmap;
    }
}

