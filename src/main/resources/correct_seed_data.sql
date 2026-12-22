-- Technical Skill Gap Analyzer: repeatable MySQL 8+ seed correction.
-- BEFORE running: take a database backup and inspect the verification queries
-- at the end. Run using the mysql CLI with --abort-source-on-error, for example:
--   mysql --abort-source-on-error -u <user> -p <database> -e "source correct_seed_data.sql"
-- Do not run with a client option that continues after errors.
-- This script does not drop/truncate tables and never deletes student/student_skill rows.
-- Student-skill collisions after canonicalization are treated as a hard preflight error.

START TRANSACTION;

-- Refuse a schema with non-InnoDB tables. If this guard errors, the mysql client
-- must stop (see --abort-source-on-error above); disconnect rolls back the transaction.
SET @correction_guard_sql = IF(
    (SELECT COUNT(*)
     FROM information_schema.tables
     WHERE table_schema = DATABASE()
       AND table_name IN ('job_role', 'skill', 'job_role_skill', 'student_skill')
       AND engine = 'InnoDB') = 4,
    'SELECT 1',
    'SELECT * FROM `__ABORT_CORRECTION_NON_INNODB_OR_MISSING_TABLE__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;

-- Do not consolidate mapping IDs if live foreign keys depend on them. The
-- current script cannot generically rewrite arbitrary child-table references.
SET @correction_guard_sql = IF(
    (SELECT COUNT(*)
     FROM information_schema.KEY_COLUMN_USAGE
     WHERE referenced_table_schema = DATABASE()
       AND referenced_table_name = 'job_role_skill'
       AND referenced_column_name = 'id') = 0,
    'SELECT 1',
    'SELECT * FROM `__ABORT_JOB_ROLE_SKILL_ID_FOREIGN_KEY__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;

-- Duplicate role/skill rows are deleted later. Refuse unknown live dependants;
-- the known join tables are explicitly redirected by this script.
SET @correction_guard_sql = IF(
    (SELECT COUNT(*)
     FROM information_schema.KEY_COLUMN_USAGE
     WHERE referenced_table_schema = DATABASE()
       AND referenced_table_name IN ('job_role', 'skill')
       AND table_name NOT IN ('job_role_skill', 'student_skill')) = 0,
    'SELECT 1',
    'SELECT * FROM `__ABORT_EXTERNAL_ROLE_OR_SKILL_FOREIGN_KEY__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;

-- Refuse invalid existing target levels rather than silently clipping existing
-- values. Null proficiency is retained and interpreted as unassessed by the app.
CREATE TEMPORARY TABLE correction_invalid_levels AS
SELECT 'job_role_skill' AS source_table, id, required_level AS level_value
FROM job_role_skill
WHERE required_level IS NULL OR required_level < 0 OR required_level > 5;

SET @correction_guard_sql = IF(
    (SELECT COUNT(*) FROM correction_invalid_levels) = 0,
    'SELECT 1',
    'SELECT * FROM `__ABORT_INVALID_REQUIRED_LEVEL__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;
DROP TEMPORARY TABLE correction_invalid_levels;

-- Check assessment collisions before the first data insert/update/delete.
-- A missing skill seed cannot already be referenced, so existing skill names
-- are enough to calculate the canonical target for this safety check.
CREATE TEMPORARY TABLE correction_preflight_skill_id_map AS
SELECT duplicate_skill.id AS old_id, canonical_skill.canonical_id
FROM skill duplicate_skill
JOIN (
    SELECT LOWER(TRIM(skill_name)) AS normalized_name, MIN(id) AS canonical_id
    FROM skill
    GROUP BY LOWER(TRIM(skill_name))
) canonical_skill
  ON LOWER(TRIM(duplicate_skill.skill_name)) = canonical_skill.normalized_name;

CREATE TEMPORARY TABLE correction_student_skill_collisions AS
SELECT assessment.student_id, skill_map.canonical_id, COUNT(*) AS row_count,
       GROUP_CONCAT(CONCAT(assessment.id, ':', COALESCE(assessment.proficiency_level, 'NULL'))
                    ORDER BY assessment.id SEPARATOR ',') AS assessment_values
FROM student_skill assessment
JOIN correction_preflight_skill_id_map skill_map ON skill_map.old_id = assessment.skill_id
GROUP BY assessment.student_id, skill_map.canonical_id
HAVING COUNT(*) > 1;

SET @correction_guard_sql = IF(
    (SELECT COUNT(*) FROM correction_student_skill_collisions) = 0,
    'SELECT 1',
    'SELECT * FROM `__ABORT_DUPLICATE_STUDENT_SKILL_ASSESSMENTS__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;
DROP TEMPORARY TABLE correction_student_skill_collisions;
DROP TEMPORARY TABLE correction_preflight_skill_id_map;

-- No data has been changed before the assessment-collision guard above.
-- Add any missing intended role names and skill catalogue entries.
INSERT INTO job_role (role_name, description)
SELECT seed.role_name, seed.description
FROM (
    SELECT 'Software Developer' AS role_name,
           'Develops software applications using programming languages' AS description
    UNION ALL SELECT 'Java Developer', 'Develops applications using Java, OOP, SQL and JDBC'
    UNION ALL SELECT 'Web Developer', 'Develops websites using HTML, CSS, JavaScript, React and APIs'
    UNION ALL SELECT 'Python Developer', 'Develops applications using Python, SQL, APIs and Django'
    UNION ALL SELECT 'Data Analyst', 'Analyzes data using Excel, SQL, Python, Statistics and Power BI'
    UNION ALL SELECT 'AI/ML Engineer', 'Builds AI and machine learning solutions using Python and Mathematics'
) AS seed
WHERE NOT EXISTS (
    SELECT 1 FROM job_role existing
    WHERE LOWER(TRIM(existing.role_name)) = LOWER(TRIM(seed.role_name))
);

INSERT INTO skill (skill_name, category)
SELECT seed.skill_name, seed.category
FROM (
    SELECT 'Java' AS skill_name, 'Programming' AS category
    UNION ALL SELECT 'Python', 'Programming'
    UNION ALL SELECT 'C++', 'Programming'
    UNION ALL SELECT 'SQL', 'Database'
    UNION ALL SELECT 'HTML', 'Web Development'
    UNION ALL SELECT 'OOP', 'Programming'
    UNION ALL SELECT 'JDBC', 'Backend'
    UNION ALL SELECT 'Data Structures', 'Programming'
    UNION ALL SELECT 'CSS', 'Web Development'
    UNION ALL SELECT 'JavaScript', 'Web Development'
    UNION ALL SELECT 'React', 'Web Development'
    UNION ALL SELECT 'APIs', 'Backend'
    UNION ALL SELECT 'Django', 'Backend'
    UNION ALL SELECT 'Excel', 'Data Analysis'
    UNION ALL SELECT 'Statistics', 'Data Analysis'
    UNION ALL SELECT 'Power BI', 'Data Analysis'
    UNION ALL SELECT 'Mathematics', 'AI/ML'
    UNION ALL SELECT 'Machine Learning', 'AI/ML'
) AS seed
WHERE NOT EXISTS (
    SELECT 1 FROM skill existing
    WHERE LOWER(TRIM(existing.skill_name)) = LOWER(TRIM(seed.skill_name))
);

-- Build canonical maps (the lowest ID wins for case/space-normalized names).
CREATE TEMPORARY TABLE correction_role_id_map AS
SELECT duplicate_role.id AS old_id, canonical_role.canonical_id
FROM job_role duplicate_role
JOIN (
    SELECT LOWER(TRIM(role_name)) AS normalized_name, MIN(id) AS canonical_id
    FROM job_role
    GROUP BY LOWER(TRIM(role_name))
) canonical_role
  ON LOWER(TRIM(duplicate_role.role_name)) = canonical_role.normalized_name;

CREATE TEMPORARY TABLE correction_skill_id_map AS
SELECT duplicate_skill.id AS old_id, canonical_skill.canonical_id
FROM skill duplicate_skill
JOIN (
    SELECT LOWER(TRIM(skill_name)) AS normalized_name, MIN(id) AS canonical_id
    FROM skill
    GROUP BY LOWER(TRIM(skill_name))
) canonical_skill
  ON LOWER(TRIM(duplicate_skill.skill_name)) = canonical_skill.normalized_name;

-- Rebuilding job_role_skill must not discard rows that cannot be resolved to
-- known role/skill names, so fail before changing any data if such rows exist.
CREATE TEMPORARY TABLE correction_role_skill_orphans AS
SELECT relationship.id
FROM job_role_skill relationship
LEFT JOIN correction_role_id_map role_map ON role_map.old_id = relationship.job_role_id
LEFT JOIN correction_skill_id_map skill_map ON skill_map.old_id = relationship.skill_id
WHERE role_map.old_id IS NULL OR skill_map.old_id IS NULL;

SET @correction_guard_sql = IF(
    (SELECT COUNT(*) FROM correction_role_skill_orphans) = 0,
    'SELECT 1',
    'SELECT * FROM `__ABORT_UNRESOLVED_ROLE_SKILL_ROWS__`'
);
PREPARE correction_guard FROM @correction_guard_sql;
EXECUTE correction_guard;
DEALLOCATE PREPARE correction_guard;

-- Build a normalized requirement set and retain the lowest existing mapping ID
-- for each canonical role/skill pair. MAX keeps the strongest requirement.
CREATE TEMPORARY TABLE correction_role_skill_merged AS
SELECT MIN(relationship.id) AS keeper_id,
       role_map.canonical_id AS job_role_id,
       skill_map.canonical_id AS skill_id,
       MAX(relationship.required_level) AS required_level
FROM job_role_skill relationship
JOIN correction_role_id_map role_map ON role_map.old_id = relationship.job_role_id
JOIN correction_skill_id_map skill_map ON skill_map.old_id = relationship.skill_id
GROUP BY role_map.canonical_id, skill_map.canonical_id;

-- Remove only redundant mapping rows, then redirect the retained IDs. This
-- order avoids composite unique-key collisions while preserving one existing
-- job_role_skill.id for every consolidated pair. FK dependants were guarded above.
DELETE redundant
FROM job_role_skill redundant
JOIN correction_role_id_map role_map ON role_map.old_id = redundant.job_role_id
JOIN correction_skill_id_map skill_map ON skill_map.old_id = redundant.skill_id
JOIN correction_role_skill_merged merged
  ON merged.job_role_id = role_map.canonical_id
 AND merged.skill_id = skill_map.canonical_id
WHERE redundant.id <> merged.keeper_id;

UPDATE job_role_skill keeper
JOIN correction_role_skill_merged merged ON merged.keeper_id = keeper.id
SET keeper.job_role_id = merged.job_role_id,
    keeper.skill_id = merged.skill_id,
    keeper.required_level = merged.required_level;

-- Redirect assessment references only after collision preflight succeeded.
UPDATE student_skill assessment
JOIN correction_skill_id_map skill_map ON skill_map.old_id = assessment.skill_id
SET assessment.skill_id = skill_map.canonical_id;

-- Six intended role definitions. Skill levels are on the requested 0-5 scale.
INSERT INTO job_role_skill (job_role_id, skill_id, required_level)
SELECT role_row.id, skill_row.id, seed.required_level
FROM (
    SELECT 'Software Developer' AS role_name, 'Java' AS skill_name, 5 AS required_level
    UNION ALL SELECT 'Software Developer', 'OOP', 4
    UNION ALL SELECT 'Software Developer', 'Data Structures', 4
    UNION ALL SELECT 'Software Developer', 'SQL', 4
    UNION ALL SELECT 'Java Developer', 'Java', 5
    UNION ALL SELECT 'Java Developer', 'OOP', 5
    UNION ALL SELECT 'Java Developer', 'SQL', 4
    UNION ALL SELECT 'Java Developer', 'JDBC', 4
    UNION ALL SELECT 'Java Developer', 'Data Structures', 3
    UNION ALL SELECT 'Web Developer', 'HTML', 4
    UNION ALL SELECT 'Web Developer', 'CSS', 4
    UNION ALL SELECT 'Web Developer', 'JavaScript', 5
    UNION ALL SELECT 'Web Developer', 'React', 3
    UNION ALL SELECT 'Web Developer', 'APIs', 3
    UNION ALL SELECT 'Python Developer', 'Python', 5
    UNION ALL SELECT 'Python Developer', 'OOP', 3
    UNION ALL SELECT 'Python Developer', 'SQL', 4
    UNION ALL SELECT 'Python Developer', 'APIs', 3
    UNION ALL SELECT 'Python Developer', 'Django', 3
    UNION ALL SELECT 'Data Analyst', 'Excel', 5
    UNION ALL SELECT 'Data Analyst', 'SQL', 4
    UNION ALL SELECT 'Data Analyst', 'Python', 3
    UNION ALL SELECT 'Data Analyst', 'Statistics', 4
    UNION ALL SELECT 'Data Analyst', 'Power BI', 4
    UNION ALL SELECT 'AI/ML Engineer', 'Python', 5
    UNION ALL SELECT 'AI/ML Engineer', 'Mathematics', 4
    UNION ALL SELECT 'AI/ML Engineer', 'Statistics', 4
    UNION ALL SELECT 'AI/ML Engineer', 'Machine Learning', 5
    UNION ALL SELECT 'AI/ML Engineer', 'SQL', 3
) seed
JOIN job_role role_row
  ON LOWER(TRIM(role_row.role_name)) = LOWER(TRIM(seed.role_name))
 AND role_row.id = (
     SELECT MIN(canonical_role.id)
     FROM job_role canonical_role
     WHERE LOWER(TRIM(canonical_role.role_name)) = LOWER(TRIM(seed.role_name))
 )
JOIN skill skill_row
  ON LOWER(TRIM(skill_row.skill_name)) = LOWER(TRIM(seed.skill_name))
 AND skill_row.id = (
     SELECT MIN(canonical_skill.id)
     FROM skill canonical_skill
     WHERE LOWER(TRIM(canonical_skill.skill_name)) = LOWER(TRIM(seed.skill_name))
 )
WHERE NOT EXISTS (
    SELECT 1 FROM job_role_skill existing
    WHERE existing.job_role_id = role_row.id
      AND existing.skill_id = skill_row.id
);

-- Remove duplicate catalogue rows only after their known references have been
-- redirected. All student_skill rows remain present with their proficiency.
DELETE duplicate_role
FROM job_role duplicate_role
JOIN correction_role_id_map role_map ON role_map.old_id = duplicate_role.id
WHERE duplicate_role.id <> role_map.canonical_id;

DELETE duplicate_skill
FROM skill duplicate_skill
JOIN correction_skill_id_map skill_map ON skill_map.old_id = duplicate_skill.id
WHERE duplicate_skill.id <> skill_map.canonical_id;

DROP TEMPORARY TABLE correction_role_skill_merged;
DROP TEMPORARY TABLE correction_role_skill_orphans;
DROP TEMPORARY TABLE correction_role_id_map;
DROP TEMPORARY TABLE correction_skill_id_map;

COMMIT;

-- Verification query 1: expect exactly six rows and a positive requirement count
-- for each role.
SELECT role_row.id, role_row.role_name, COUNT(relationship.id) AS required_skill_count
FROM job_role role_row
LEFT JOIN job_role_skill relationship ON relationship.job_role_id = role_row.id
WHERE role_row.role_name IN (
    'Software Developer', 'Java Developer', 'Web Developer',
    'Python Developer', 'Data Analyst', 'AI/ML Engineer'
)
GROUP BY role_row.id, role_row.role_name
ORDER BY role_row.role_name;

-- Verification query 2: inspect the exact role, skill and target-level mappings.
SELECT role_row.role_name, skill_row.skill_name, relationship.required_level
FROM job_role_skill relationship
JOIN job_role role_row ON role_row.id = relationship.job_role_id
JOIN skill skill_row ON skill_row.id = relationship.skill_id
WHERE role_row.role_name IN (
    'Software Developer', 'Java Developer', 'Web Developer',
    'Python Developer', 'Data Analyst', 'AI/ML Engineer'
)
ORDER BY role_row.role_name, skill_row.skill_name;

-- Verification query 3: every assessment row should resolve to a student and skill.
SELECT COUNT(*) AS assessment_rows,
       SUM(student.id IS NULL) AS missing_students,
       SUM(skill_row.id IS NULL) AS missing_skills
FROM student_skill assessment
LEFT JOIN student ON student.id = assessment.student_id
LEFT JOIN skill skill_row ON skill_row.id = assessment.skill_id;

-- Verification query 4: should return no rows; duplicates make current Java
-- first-match logic ambiguous and should be resolved before rerunning this script.
SELECT student_id, skill_id, COUNT(*) AS assessment_count,
       GROUP_CONCAT(CONCAT(id, ':', COALESCE(proficiency_level, 'NULL'))
                    ORDER BY id SEPARATOR ',') AS proficiency_values
FROM student_skill
GROUP BY student_id, skill_id
HAVING COUNT(*) > 1;

-- Verification query 5: inspect live storage engines; all four must be InnoDB.
SELECT table_name, engine
FROM information_schema.tables
WHERE table_schema = DATABASE()
  AND table_name IN ('job_role', 'skill', 'job_role_skill', 'student_skill')
ORDER BY table_name;

-- Verification query 6: inspect live foreign keys into the catalogue/mapping
-- tables. References to job_role_skill.id must be absent for consolidation.
SELECT table_schema, table_name, column_name, constraint_name,
       referenced_table_schema, referenced_table_name, referenced_column_name
FROM information_schema.KEY_COLUMN_USAGE
WHERE referenced_table_schema = DATABASE()
  AND referenced_table_name IN ('job_role_skill', 'job_role', 'skill')
ORDER BY referenced_table_name, table_name, column_name;

-- Verification query 7: inspect live indexes. The checked-in dump has primary
-- keys on id only; this query shows any extra unique constraints in live MySQL.
SELECT table_name, index_name, non_unique,
       GROUP_CONCAT(column_name ORDER BY seq_in_index SEPARATOR ',') AS indexed_columns
FROM information_schema.statistics
WHERE table_schema = DATABASE()
  AND table_name IN ('job_role', 'skill', 'job_role_skill', 'student_skill')
GROUP BY table_name, index_name, non_unique
ORDER BY table_name, index_name;
