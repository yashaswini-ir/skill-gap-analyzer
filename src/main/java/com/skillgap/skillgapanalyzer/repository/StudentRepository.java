package com.skillgap.skillgapanalyzer.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillgap.skillgapanalyzer.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmailIgnoreCase(String email);

}
