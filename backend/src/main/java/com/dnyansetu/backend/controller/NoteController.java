package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Note;
import com.dnyansetu.backend.service.NoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
public class NoteController {

    @Autowired
    private NoteService noteService;

    @GetMapping("/batch/{batchId}")
    public ResponseEntity<List<Note>> getNotesByBatch(@PathVariable Integer batchId) {
        List<Note> notes = noteService.getNotesByBatch(batchId);
        return ResponseEntity.ok(notes);
    }
}
