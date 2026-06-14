package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.*;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentProgressRepository progressRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public Student getProfile(String email) {
        return studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with email: " + email));
    }

    public Student updateProfile(String email, String fullName, String phone) {
        Student student = getProfile(email);
        student.setFullName(fullName);
        student.setPhone(phone);
        return studentRepository.save(student);
    }

    public Student updateProfileImage(String email, String imageUrl) {
        Student student = getProfile(email);
        student.setProfileImage(imageUrl);
        return studentRepository.save(student);
    }

    public List<Batch> getEnrolledBatches(Integer studentId) {
        List<Enrollment> enrollments = enrollmentRepository.findByStudentStudentId(studentId);
        return enrollments.stream().map(Enrollment::getBatch).collect(Collectors.toList());
    }

    public List<StudentProgress> getProgressList(Integer studentId) {
        return progressRepository.findByStudentStudentId(studentId);
    }

    public List<Payment> getPayments(Integer studentId) {
        return paymentRepository.findByStudentStudentId(studentId);
    }
}
