package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.dto.UpdateProfileRequest;
import com.dnyansetu.backend.entity.Batch;
import com.dnyansetu.backend.entity.Payment;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.StudentProgress;
import com.dnyansetu.backend.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @GetMapping("/profile")
    public ResponseEntity<Student> getProfile(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        return ResponseEntity.ok(student);
    }

    @PutMapping("/profile")
    public ResponseEntity<Student> updateProfile(Principal principal, @Valid @RequestBody UpdateProfileRequest request) {
        Student updated = studentService.updateProfile(principal.getName(), request.getFullName(), request.getPhone());
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Batch>> getEnrolledBatches(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        List<Batch> batches = studentService.getEnrolledBatches(student.getStudentId());
        return ResponseEntity.ok(batches);
    }

    @GetMapping("/progress")
    public ResponseEntity<List<StudentProgress>> getProgress(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        List<StudentProgress> progress = studentService.getProgressList(student.getStudentId());
        return ResponseEntity.ok(progress);
    }

    @GetMapping("/payments")
    public ResponseEntity<List<Payment>> getPayments(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        List<Payment> payments = studentService.getPayments(student.getStudentId());
        return ResponseEntity.ok(payments);
    }
}
