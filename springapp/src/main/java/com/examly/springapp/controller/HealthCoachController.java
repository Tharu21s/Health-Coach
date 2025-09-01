package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.HealthCoach;
import com.examly.springapp.service.HealthCoachService;
import com.examly.springapp.exception.InvalidExperienceException;

import java.util.List;

@RestController
public class HealthCoachController {

    @Autowired
    private HealthCoachService service;

    @PostMapping("/addCoach")
    public ResponseEntity<?> addCoach(@RequestBody HealthCoach coach) {
        try {
            HealthCoach saved = service.addCoach(coach);
            return ResponseEntity.ok(saved);
        } catch (InvalidExperienceException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/getAllCoaches")
    public List<HealthCoach> getAllCoaches() {
        return service.getAllCoaches();
    }

}
