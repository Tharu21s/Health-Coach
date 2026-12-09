package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.HealthCoachApplication;
import com.examly.springapp.security.JwtUtil;
import com.examly.springapp.service.HealthCoachService;
import com.examly.springapp.exception.InvalidExperienceException;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
public class HealthCoachController {

    @Autowired
    private HealthCoachService service;
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/addCoach")
    public ResponseEntity<?> addCoach(@RequestBody HealthCoachApplication coach) {
        try {
            return ResponseEntity.ok(service.addCoach(coach));
        } catch (InvalidExperienceException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/apply")
    public ResponseEntity<?> apply(@RequestBody HealthCoachApplication coach) {
        return addCoach(coach);
    }

    @GetMapping("/getAllCoaches")
    public List<HealthCoachApplication> getAllCoaches() {
        return service.getAllCoaches();
    }

    @GetMapping("/myApplication")
    public ResponseEntity<?> getMyApplication(@RequestHeader("Authorization") String token) {
        String username = jwtUtil.getUsernameFromToken(token.substring(7));
        Optional<HealthCoachApplication> application = service.getApplicationByUsername(username);

        if (application.isPresent()) {
            return ResponseEntity.ok(application.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                                .body("No application found.");
        }
    }



    @PutMapping("/updateCoach/{id}")
    public ResponseEntity<?> updateCoach(@PathVariable Long id, @RequestBody HealthCoachApplication coach) {
        try {
            return ResponseEntity.ok(service.updateCoach(id, coach));
        } catch (InvalidExperienceException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/deleteCoach/{id}")
    public ResponseEntity<?> deleteCoach(@PathVariable Long id) {
        try {
            service.deleteCoach(id);
            return ResponseEntity.ok("Coach deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/searchBySpecialization")
    public List<HealthCoachApplication> searchBySpecialization(@RequestParam String specialization) {
        return service.searchBySpecialization(specialization);
    }
}
