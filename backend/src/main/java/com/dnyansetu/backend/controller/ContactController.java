package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.ContactMessage;
import com.dnyansetu.backend.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping
    public ResponseEntity<?> saveMessage(@Valid @RequestBody ContactMessage message) {
        ContactMessage saved = contactService.saveMessage(message);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Your message has been submitted successfully.");
        return ResponseEntity.ok(response);
    }
}
