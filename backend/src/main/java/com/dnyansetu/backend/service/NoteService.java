package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.Note;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NoteService {

    @Autowired
    private NoteRepository noteRepository;

    public List<Note> getNotesByBatch(Integer batchId) {
        return noteRepository.findByBatchBatchId(batchId);
    }

    public Note getNoteById(Integer noteId) {
        return noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));
    }
}
