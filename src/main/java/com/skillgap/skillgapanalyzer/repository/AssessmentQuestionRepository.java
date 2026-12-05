
package com.skillgap.skillgapanalyzer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillgap.skillgapanalyzer.entity.AssessmentQuestion;

public interface AssessmentQuestionRepository
        extends JpaRepository<AssessmentQuestion, Long> {

    List<AssessmentQuestion> findBySkillId(Long skillId);

    List<AssessmentQuestion> findBySkillIdAndDifficultyLevel(
            Long skillId, Integer difficultyLevel);
}
