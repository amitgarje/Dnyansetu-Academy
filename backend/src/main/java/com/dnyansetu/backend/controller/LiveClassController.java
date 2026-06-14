package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.LiveClass;
import com.dnyansetu.backend.entity.LiveClassStatus;
import com.dnyansetu.backend.service.LiveClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

import java.util.List;

@RestController
@RequestMapping("/api/admin/live-classes")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class LiveClassController {

    @Autowired
    private LiveClassService liveClassService;

    @GetMapping
    public ResponseEntity<List<LiveClass>> getAllLiveClasses() {
        return ResponseEntity.ok(liveClassService.getAllLiveClasses());
    }

    @GetMapping("/batch/{batchId}")
    public ResponseEntity<List<LiveClass>> getLiveClassesByBatch(@PathVariable Integer batchId) {
        return ResponseEntity.ok(liveClassService.getLiveClassesByBatch(batchId));
    }

    @PostMapping
    public ResponseEntity<LiveClass> createLiveClass(
            @RequestParam("batchId") Integer batchId,
            @RequestBody LiveClass liveClass) {
        return ResponseEntity.ok(liveClassService.createLiveClass(liveClass, batchId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LiveClass> updateLiveClass(
            @PathVariable Integer id,
            @RequestParam("batchId") Integer batchId,
            @RequestBody LiveClass liveClass) {
        return ResponseEntity.ok(liveClassService.updateLiveClass(id, liveClass, batchId));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<LiveClass> updateLiveClassStatus(
            @PathVariable Integer id,
            @RequestBody Map<String, String> payload) {
        LiveClassStatus status = LiveClassStatus.valueOf(payload.get("status"));
        return ResponseEntity.ok(liveClassService.updateLiveClassStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteLiveClass(@PathVariable Integer id) {
        liveClassService.deleteLiveClass(id);
        return ResponseEntity.ok().build();
    }
}
