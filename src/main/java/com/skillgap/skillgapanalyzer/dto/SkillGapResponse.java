
package com.skillgap.skillgapanalyzer.dto;

public class SkillGapResponse {

    private String skillName;
    private Integer requiredLevel;
    private Integer studentLevel;
    private String status;

    public SkillGapResponse() {
    }

    public SkillGapResponse(String skillName, Integer requiredLevel,
                            Integer studentLevel, String status) {
        this.skillName = skillName;
        this.requiredLevel = requiredLevel;
        this.studentLevel = studentLevel;
        this.status = status;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public Integer getRequiredLevel() {
        return requiredLevel;
    }

    public void setRequiredLevel(Integer requiredLevel) {
        this.requiredLevel = requiredLevel;
    }

    public Integer getStudentLevel() {
        return studentLevel;
    }

    public void setStudentLevel(Integer studentLevel) {
        this.studentLevel = studentLevel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
