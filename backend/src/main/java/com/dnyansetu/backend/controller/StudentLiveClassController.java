package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.LiveClass;
import com.dnyansetu.backend.service.LiveClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student/live-classes")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class StudentLiveClassController {

    @Autowired
    private LiveClassService liveClassService;

    @GetMapping("/ongoing/{batchId}")
    public ResponseEntity<List<LiveClass>> getOngoingLiveClasses(@PathVariable Integer batchId) {
        return ResponseEntity.ok(liveClassService.getOngoingLiveClassesByBatch(batchId));
    }
}
