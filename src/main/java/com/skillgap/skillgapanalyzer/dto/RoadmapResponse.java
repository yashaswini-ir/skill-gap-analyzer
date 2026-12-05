
package com.skillgap.skillgapanalyzer.dto;

public class RoadmapResponse {

    private String skillName;
    private String currentStatus;
    private String recommendation;

    public RoadmapResponse() {
    }

    public RoadmapResponse(String skillName, String currentStatus,
                           String recommendation) {
        this.skillName = skillName;
        this.currentStatus = currentStatus;
        this.recommendation = recommendation;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public String getCurrentStatus() {
        return currentStatus;
    }

    public void setCurrentStatus(String currentStatus) {
        this.currentStatus = currentStatus;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }
}
