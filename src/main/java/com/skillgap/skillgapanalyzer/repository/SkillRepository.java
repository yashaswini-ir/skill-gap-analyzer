
package com.skillgap.skillgapanalyzer.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillgap.skillgapanalyzer.entity.Skill;

public interface SkillRepository extends JpaRepository<Skill, Long> {

}
