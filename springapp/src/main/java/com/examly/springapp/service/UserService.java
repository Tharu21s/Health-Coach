package com.examly.springapp.service;

import com.examly.springapp.model.User;
import com.examly.springapp.model.HealthCoachApplication;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.HealthCoachRepo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private HealthCoachRepo healthCoachRepo;

    // Find user by username
    public Optional<User> findByUsername(String username) {
        return userRepo.findByUsername(username);
    }

    // Save a new user
    public User saveUser(User user) {
        return userRepo.save(user);
    }

    // Get HealthCoach applications of a user
    public List<HealthCoachApplication> getApplicationsByUsername(String username) {
        return healthCoachRepo.findByUsername(username);
    }

    // Save a new HealthCoach application
    public HealthCoachApplication saveApplication(HealthCoachApplication application) {
        return healthCoachRepo.save(application);
    }
}
