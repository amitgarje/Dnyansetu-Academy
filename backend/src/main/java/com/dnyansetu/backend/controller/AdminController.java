package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.dto.StatsResponseDTO;
import com.dnyansetu.backend.entity.*;
import com.dnyansetu.backend.service.AdminService;
import com.dnyansetu.backend.service.ContactService;
import com.dnyansetu.backend.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private ContactService contactService;

    // Stats
    @GetMapping("/stats")
    public ResponseEntity<StatsResponseDTO> getStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    // Students CRUD
    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(adminService.getAllStudents());
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Integer id) {
        return ResponseEntity.ok(adminService.getStudentById(id));
    }

    @PostMapping("/students")
    public ResponseEntity<Student> createStudent(@Valid @RequestBody Student student) {
        return ResponseEntity.ok(adminService.createStudent(student));
    }

    @PutMapping("/students/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Integer id, @Valid @RequestBody Student student) {
        return ResponseEntity.ok(adminService.updateStudent(id, student));
    }

    @DeleteMapping("/students/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Integer id) {
        adminService.deleteStudent(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Student deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Course CRUD
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(adminService.getAllCourses());
    }

    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@Valid @RequestBody Course course) {
        return ResponseEntity.ok(adminService.createCourse(course));
    }

    @PostMapping("/courses/upload")
    public ResponseEntity<Course> uploadCourseWithThumbnail(
            @RequestParam("courseName") String courseName,
            @RequestParam("description") String description,
            @RequestParam("duration") String duration,
            @RequestParam("fees") java.math.BigDecimal fees,
            @RequestParam("status") String status,
            @RequestParam(value = "deadline", required = false) String deadline,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        Course course = adminService.createCourseWithFile(courseName, description, duration, fees, status, deadline, file);
        return ResponseEntity.ok(course);
    }

    @PostMapping("/courses/{id}/upload")
    public ResponseEntity<Course> updateCourseWithThumbnail(
            @PathVariable Integer id,
            @RequestParam("courseName") String courseName,
            @RequestParam("description") String description,
            @RequestParam("duration") String duration,
            @RequestParam("fees") java.math.BigDecimal fees,
            @RequestParam("status") String status,
            @RequestParam(value = "deadline", required = false) String deadline,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        Course course = adminService.updateCourseWithFile(id, courseName, description, duration, fees, status, deadline, file);
        return ResponseEntity.ok(course);
    }

    @PutMapping("/courses/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Integer id, @Valid @RequestBody Course course) {
        return ResponseEntity.ok(adminService.updateCourse(id, course));
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable Integer id) {
        adminService.deleteCourse(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Course deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Batch CRUD
    @GetMapping("/batches")
    public ResponseEntity<List<Batch>> getAllBatches() {
        return ResponseEntity.ok(adminService.getAllBatches());
    }

    @PostMapping("/batches")
    public ResponseEntity<Batch> createBatch(@Valid @RequestBody Batch batch) {
        return ResponseEntity.ok(adminService.createBatch(batch));
    }

    @PutMapping("/batches/{id}")
    public ResponseEntity<Batch> updateBatch(@PathVariable Integer id, @Valid @RequestBody Batch batch) {
        return ResponseEntity.ok(adminService.updateBatch(id, batch));
    }

    @DeleteMapping("/batches/{id}")
    public ResponseEntity<?> deleteBatch(@PathVariable Integer id) {
        adminService.deleteBatch(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Batch deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Lecture CRUD
    @GetMapping("/lectures")
    public ResponseEntity<List<Lecture>> getAllLectures() {
        return ResponseEntity.ok(adminService.getAllLectures());
    }

    @PostMapping("/lectures")
    public ResponseEntity<Lecture> createLecture(@Valid @RequestBody Lecture lecture) {
        return ResponseEntity.ok(adminService.createLecture(lecture));
    }

    @PostMapping("/lectures/upload")
    public ResponseEntity<Lecture> uploadLectureWithVideo(
            @RequestParam("lectureTitle") String lectureTitle,
            @RequestParam("batchId") Integer batchId,
            @RequestParam("lectureOrder") Integer lectureOrder,
            @RequestParam("duration") String duration,
            @RequestParam(value = "isLive", required = false) Boolean isLive,
            @RequestParam(value = "liveUrl", required = false) String liveUrl,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        Lecture lecture = adminService.createLectureWithFile(lectureTitle, batchId, lectureOrder, duration, isLive, liveUrl, file);
        return ResponseEntity.ok(lecture);
    }

    @PostMapping("/lectures/{id}/upload")
    public ResponseEntity<Lecture> updateLectureWithVideo(
            @PathVariable Integer id,
            @RequestParam("lectureTitle") String lectureTitle,
            @RequestParam("batchId") Integer batchId,
            @RequestParam("lectureOrder") Integer lectureOrder,
            @RequestParam("duration") String duration,
            @RequestParam(value = "isLive", required = false) Boolean isLive,
            @RequestParam(value = "liveUrl", required = false) String liveUrl,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        Lecture lecture = adminService.updateLectureWithFile(id, lectureTitle, batchId, lectureOrder, duration, isLive, liveUrl, file);
        return ResponseEntity.ok(lecture);
    }

    @PutMapping("/lectures/{id}")
    public ResponseEntity<Lecture> updateLecture(@PathVariable Integer id, @Valid @RequestBody Lecture lecture) {
        return ResponseEntity.ok(adminService.updateLecture(id, lecture));
    }

    @DeleteMapping("/lectures/{id}")
    public ResponseEntity<?> deleteLecture(@PathVariable Integer id) {
        adminService.deleteLecture(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Lecture deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Note CRUD
    @GetMapping("/notes")
    public ResponseEntity<List<Note>> getAllNotes() {
        return ResponseEntity.ok(adminService.getAllNotes());
    }

    @PostMapping("/notes")
    public ResponseEntity<Note> createNote(@Valid @RequestBody Note note) {
        return ResponseEntity.ok(adminService.createNote(note));
    }

    @PutMapping("/notes/{id}")
    public ResponseEntity<Note> updateNote(@PathVariable Integer id, @Valid @RequestBody Note note) {
        return ResponseEntity.ok(adminService.updateNote(id, note));
    }

    @DeleteMapping("/notes/{id}")
    public ResponseEntity<?> deleteNote(@PathVariable Integer id) {
        adminService.deleteNote(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Note deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Test CRUD
    @GetMapping("/tests")
    public ResponseEntity<List<Test>> getAllTests() {
        return ResponseEntity.ok(adminService.getAllTests());
    }

    @PostMapping("/tests")
    public ResponseEntity<Test> createTest(@Valid @RequestBody Test test) {
        return ResponseEntity.ok(adminService.createTest(test));
    }

    @PutMapping("/tests/{id}")
    public ResponseEntity<Test> updateTest(@PathVariable Integer id, @Valid @RequestBody Test test) {
        return ResponseEntity.ok(adminService.updateTest(id, test));
    }

    @DeleteMapping("/tests/{id}")
    public ResponseEntity<?> deleteTest(@PathVariable Integer id) {
        adminService.deleteTest(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Test deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Question CRUD
    @GetMapping("/questions")
    public ResponseEntity<List<Question>> getAllQuestions() {
        return ResponseEntity.ok(adminService.getAllQuestions());
    }

    @PostMapping("/questions")
    public ResponseEntity<Question> createQuestion(@Valid @RequestBody Question question) {
        return ResponseEntity.ok(adminService.createQuestion(question));
    }

    @PutMapping("/questions/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Integer id, @Valid @RequestBody Question question) {
        return ResponseEntity.ok(adminService.updateQuestion(id, question));
    }

    @DeleteMapping("/questions/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Integer id) {
        adminService.deleteQuestion(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Question deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Enrollment Management
    @PostMapping("/enroll")
    public ResponseEntity<?> enrollStudent(@RequestParam Integer studentId, @RequestParam Integer batchId) {
        Enrollment enrollment = adminService.enrollStudent(studentId, batchId);
        return ResponseEntity.ok(enrollment);
    }

    // Payments Management
    @GetMapping("/payments")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    @PostMapping("/payments/{paymentId}/approve")
    public ResponseEntity<Payment> approvePayment(@PathVariable Integer paymentId) {
        Payment updated = paymentService.updatePaymentStatus(paymentId, Payment.PaymentStatus.APPROVED);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/payments/{paymentId}/reject")
    public ResponseEntity<Payment> rejectPayment(@PathVariable Integer paymentId) {
        Payment updated = paymentService.updatePaymentStatus(paymentId, Payment.PaymentStatus.REJECTED);
        return ResponseEntity.ok(updated);
    }

    // Contact Messages
    @GetMapping("/contact-messages")
    public ResponseEntity<List<ContactMessage>> getContactMessages() {
        return ResponseEntity.ok(contactService.getAllMessages());
    }
}
