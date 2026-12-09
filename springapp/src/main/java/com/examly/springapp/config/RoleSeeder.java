package com.examly.springapp.config;

import com.examly.springapp.model.Role;
import com.examly.springapp.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RoleSeeder {

    @Bean
    CommandLineRunner initRoles(RoleRepository roleRepository) {
        return args -> {
            // Check and insert roles only if they don't exist
            if (roleRepository.findByName("ROLE_APPLICANT").isEmpty()) {
                roleRepository.save(new Role("ROLE_APPLICANT"));
            }
            if (roleRepository.findByName("ROLE_REVIEWER").isEmpty()) {
                roleRepository.save(new Role("ROLE_REVIEWER"));
            }
            if (roleRepository.findByName("ROLE_ADMIN").isEmpty()) {
                roleRepository.save(new Role("ROLE_ADMIN"));
            }
        };
    }
}
