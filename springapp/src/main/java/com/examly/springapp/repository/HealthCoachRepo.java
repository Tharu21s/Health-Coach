package com.examly.springapp.repository;

import com.examly.springapp.model.HealthCoachApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HealthCoachRepo extends JpaRepository<HealthCoachApplication, Long> {
    List<HealthCoachApplication> findByUsername(String username);
    List<HealthCoachApplication> findBySpecialization(String specialization);
}
