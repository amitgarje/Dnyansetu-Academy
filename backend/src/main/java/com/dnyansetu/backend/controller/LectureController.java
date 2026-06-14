package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Lecture;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.StudentProgress;
import com.dnyansetu.backend.service.LectureService;
import com.dnyansetu.backend.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/lectures")
public class LectureController {

    @Autowired
    private LectureService lectureService;

    @Autowired
    private StudentService studentService;

    @GetMapping("/batch/{batchId}")
    public ResponseEntity<List<Lecture>> getLecturesByBatch(@PathVariable Integer batchId) {
        List<Lecture> lectures = lectureService.getLecturesByBatch(batchId);
        return ResponseEntity.ok(lectures);
    }

    @PostMapping("/{lectureId}/watch")
    public ResponseEntity<StudentProgress> markLectureAsWatched(@PathVariable Integer lectureId, Principal principal) {
        Student student = studentService.getProfile(principal.getName());
        StudentProgress progress = lectureService.markAsWatched(student.getStudentId(), lectureId);
        return ResponseEntity.ok(progress);
    }
}
