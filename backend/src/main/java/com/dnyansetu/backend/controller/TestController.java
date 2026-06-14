package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.dto.TestSubmissionDTO;
import com.dnyansetu.backend.entity.Question;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.Test;
import com.dnyansetu.backend.entity.TestResult;
import com.dnyansetu.backend.service.StudentService;
import com.dnyansetu.backend.service.TestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/tests")
public class TestController {

    @Autowired
    private TestService testService;

    @Autowired
    private StudentService studentService;

    @GetMapping("/batch/{batchId}")
    public ResponseEntity<List<Test>> getTestsByBatch(@PathVariable Integer batchId) {
        List<Test> tests = testService.getTestsByBatch(batchId);
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/{testId}/questions")
    public ResponseEntity<List<Question>> getQuestionsForTest(@PathVariable Integer testId) {
        List<Question> questions = testService.getQuestionsForTest(testId);
        return ResponseEntity.ok(questions);
    }

    @PostMapping("/{testId}/submit")
    public ResponseEntity<TestResult> submitTest(
            @PathVariable Integer testId,
            @RequestBody TestSubmissionDTO submission,
            Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        TestResult result = testService.submitTest(student.getStudentId(), testId, submission);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/history")
    public ResponseEntity<List<TestResult>> getTestHistory(Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        List<TestResult> history = testService.getTestHistory(student.getStudentId());
        return ResponseEntity.ok(history);
    }
}
