package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Payment;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.service.PaymentService;
import com.dnyansetu.backend.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.math.BigDecimal;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private StudentService studentService;

    @PostMapping("/upload")
    public ResponseEntity<Payment> uploadScreenshot(
            @RequestParam("amount") BigDecimal amount,
            @RequestParam("paymentMethod") String paymentMethod,
            @RequestParam("utrNumber") String utrNumber,
            @RequestParam("courseId") Integer courseId,
            @RequestParam("file") MultipartFile file,
            Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        Payment payment = paymentService.uploadPaymentScreenshot(student.getStudentId(), courseId, amount, paymentMethod, utrNumber, file);
        return ResponseEntity.ok(payment);
    }

    @GetMapping("/status")
    public ResponseEntity<List<Payment>> getPaymentStatus(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        List<Payment> payments = paymentService.getPaymentsByStudent(student.getStudentId());
        return ResponseEntity.ok(payments);
    }
}
