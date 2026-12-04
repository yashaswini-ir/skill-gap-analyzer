package com.skillgap.skillgapanalyzer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillgap.skillgapanalyzer.entity.JobRoleSkill;

public interface JobRoleSkillRepository extends JpaRepository<JobRoleSkill, Long> {

    List<JobRoleSkill> findByJobRoleId(Long jobRoleId);

}