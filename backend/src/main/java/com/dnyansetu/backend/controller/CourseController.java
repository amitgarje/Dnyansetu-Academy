package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Course;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.service.CourseService;
import com.dnyansetu.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public ResponseEntity<List<Course>> getAllActiveCourses(Principal principal) {
        List<Course> courses = courseService.getAllActiveCourses();
        return ResponseEntity.ok(courses);

    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Integer id) {
        Course course = courseService.getCourseById(id);
        return ResponseEntity.ok(course);
    }
}
