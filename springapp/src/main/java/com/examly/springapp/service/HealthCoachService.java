package com.examly.springapp.service;

import com.examly.springapp.model.HealthCoachApplication;
import com.examly.springapp.repository.HealthCoachRepo;
import com.examly.springapp.exception.InvalidExperienceException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HealthCoachService {

    @Autowired
    private HealthCoachRepo healthCoachRepo;

    public HealthCoachApplication addCoach(HealthCoachApplication coach) throws InvalidExperienceException {
        if (coach.getExperience() < 0) {
            throw new InvalidExperienceException("Experience cannot be negative.");
        }
        return healthCoachRepo.save(coach);
    }

    public List<HealthCoachApplication> getAllCoaches() {
        return healthCoachRepo.findAll();
    }

    public Optional<HealthCoachApplication> getApplicationByUsername(String username) {
        List<HealthCoachApplication> list = healthCoachRepo.findByUsername(username);
        return list.isEmpty() ? Optional.empty() : Optional.of(list.get(0)); // return first application
    }

    public HealthCoachApplication updateCoach(Long id, HealthCoachApplication coach) throws InvalidExperienceException {
        Optional<HealthCoachApplication> existingOpt = healthCoachRepo.findById(id);
        if (existingOpt.isEmpty()) {
            throw new RuntimeException("Coach not found");
        }

        if (coach.getExperience() < 0) {
            throw new InvalidExperienceException("Experience cannot be negative.");
        }

        HealthCoachApplication existing = existingOpt.get();
        existing.setName(coach.getName());
        existing.setSpecialization(coach.getSpecialization());
        existing.setCertification(coach.getCertification());
        existing.setExperience(coach.getExperience());
        existing.setPhoneNumber(coach.getPhoneNumber());

        return healthCoachRepo.save(existing);
    }

    public void deleteCoach(Long id) {
        healthCoachRepo.deleteById(id);
    }

    public List<HealthCoachApplication> searchBySpecialization(String specialization) {
        return healthCoachRepo.findBySpecialization(specialization);
    }
}
