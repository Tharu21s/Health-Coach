package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.HealthCoach;
import com.examly.springapp.repository.HealthCoachRepo;
import com.examly.springapp.exception.InvalidExperienceException;

import java.util.List;

@Service
public class HealthCoachService {

    @Autowired
    private HealthCoachRepo repo;

    public HealthCoach addCoach(HealthCoach coach) {
        if (coach.getExperience() < 0) {
            throw new InvalidExperienceException("Experience cannot be negative.");
        }
        return repo.save(coach);
    }

    public List<HealthCoach> getAllCoaches() {
        return repo.findAll();
    }

}
