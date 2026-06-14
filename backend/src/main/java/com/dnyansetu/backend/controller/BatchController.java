package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Batch;
import com.dnyansetu.backend.service.BatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/batches")
public class BatchController {

    @Autowired
    private BatchService batchService;

    @GetMapping
    public ResponseEntity<List<Batch>> getAllBatches() {
        return ResponseEntity.ok(batchService.getAllBatches());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Batch> getBatchById(@PathVariable Integer id) {
        return ResponseEntity.ok(batchService.getBatchById(id));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Batch>> getBatchesByCourseId(@PathVariable Integer courseId) {
        return ResponseEntity.ok(batchService.getBatchesByCourseId(courseId));
    }
}
