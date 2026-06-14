package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.Payment;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.Course;
import com.dnyansetu.backend.entity.Batch;
import com.dnyansetu.backend.entity.Enrollment;
import com.dnyansetu.backend.exception.BadRequestException;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.PaymentRepository;
import com.dnyansetu.backend.repository.StudentRepository;
import com.dnyansetu.backend.repository.CourseRepository;
import com.dnyansetu.backend.repository.BatchRepository;
import com.dnyansetu.backend.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private BatchRepository batchRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public Payment uploadPaymentScreenshot(Integer studentId, Integer courseId, BigDecimal amount, String paymentMethod, String utrNumber, MultipartFile file) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if (utrNumber == null || utrNumber.trim().isEmpty()) {
            throw new BadRequestException("UTR number is required");
        }
        if (paymentRepository.existsByUtrNumber(utrNumber)) {
            throw new BadRequestException("This UTR number has already been submitted");
        }

        if (file.isEmpty()) {
            throw new BadRequestException("Please select a screenshot file to upload");
        }

        try {
            // Ensure target directory exists
            Path uploadPath = Paths.get(uploadDir, "payments");
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String fileExtension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = UUID.randomUUID().toString() + fileExtension;
            Path filePath = uploadPath.resolve(filename);

            // Copy file content
            Files.copy(file.getInputStream(), filePath);

            // Create Payment Entity
            Payment payment = new Payment();
            payment.setStudent(student);
            payment.setCourse(course);
            payment.setAmount(amount);
            payment.setPaymentMethod(paymentMethod);
            payment.setUtrNumber(utrNumber);
            payment.setScreenshotUrl("/uploads/payments/" + filename);
            payment.setPaymentStatus(Payment.PaymentStatus.PENDING);

            return paymentRepository.save(payment);

        } catch (IOException e) {
            throw new RuntimeException("Could not save screenshot file: " + e.getMessage());
        }
    }

    public List<Payment> getPaymentsByStudent(Integer studentId) {
        return paymentRepository.findByStudentStudentId(studentId);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment updatePaymentStatus(Integer paymentId, Payment.PaymentStatus status) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));
        payment.setPaymentStatus(status);
        Payment saved = paymentRepository.save(payment);

        if (status == Payment.PaymentStatus.APPROVED && payment.getCourse() != null) {
            Integer courseId = payment.getCourse().getCourseId();
            List<Batch> batches = batchRepository.findByCourseCourseId(courseId);
            Batch batchToEnroll = null;
            if (!batches.isEmpty()) {
                batchToEnroll = batches.get(0);
            } else {
                batchToEnroll = new Batch();
                batchToEnroll.setCourse(payment.getCourse());
                batchToEnroll.setBatchName("Default Batch - " + payment.getCourse().getCourseName());
                batchToEnroll.setStartDate(java.time.LocalDate.now());
                batchToEnroll.setEndDate(java.time.LocalDate.now().plusYears(1));
                batchToEnroll.setBatchStatus(Batch.BatchStatus.ONGOING);
                batchToEnroll = batchRepository.save(batchToEnroll);
            }

            if (!enrollmentRepository.existsByStudentStudentIdAndBatchBatchId(payment.getStudent().getStudentId(), batchToEnroll.getBatchId())) {
                Enrollment enrollment = new Enrollment();
                enrollment.setStudent(payment.getStudent());
                enrollment.setBatch(batchToEnroll);
                enrollmentRepository.save(enrollment);
            }
        }
        return saved;
    }
}
