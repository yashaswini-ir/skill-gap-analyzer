
package com.skillgap.skillgapanalyzer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.skillgap.skillgapanalyzer.entity.Skill;
import com.skillgap.skillgapanalyzer.repository.SkillRepository;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public Skill saveSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }
}

