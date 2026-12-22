
package com.skillgap.skillgapanalyzer.service;

import java.util.List;
import java.util.regex.Pattern;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.skillgap.skillgapanalyzer.entity.Student;
import com.skillgap.skillgapanalyzer.repository.StudentRepository;

@Service
public class StudentService {

    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student saveStudent(Student student) {
        if (student == null
                || isBlank(student.getName())
                || isBlank(student.getEmail())
                || isBlank(student.getCollege())
                || isBlank(student.getDepartment())
                || student.getYearOfStudy() == null
                || student.getYearOfStudy() < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Name, email, college, department, and a positive year of study are required.");
        }

        String normalizedEmail = student.getEmail().trim();
        if (!EMAIL_PATTERN.matcher(normalizedEmail).matches()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "A valid email address is required.");
        }
        student.setEmail(normalizedEmail);

        if (student.getId() == null
                && studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "A student with this email is already registered.");
        }

        return studentRepository.save(student);
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
}
