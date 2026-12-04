package com.skillgap.skillgapanalyzer.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class JobRoleSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer requiredLevel;
    private Long jobRoleId;
    private Long skillId;

    public JobRoleSkill() {
    }

    public JobRoleSkill(Long jobRoleId, Long skillId, Integer requiredLevel) {
        this.jobRoleId = jobRoleId;
        this.skillId = skillId;
        this.requiredLevel = requiredLevel;
    }

    public Long getId() {
        return id;
    }

    public Long getJobRoleId() {
        return jobRoleId;
    }

    public void setJobRoleId(Long jobRoleId) {
        this.jobRoleId = jobRoleId;
    }

    public Long getSkillId() {
        return skillId;
    }

    public void setSkillId(Long skillId) {
        this.skillId = skillId;
    }

    public Integer getRequiredLevel() {
        return requiredLevel;
    }

    public void setRequiredLevel(Integer requiredLevel) {
        this.requiredLevel = requiredLevel;
    }
}