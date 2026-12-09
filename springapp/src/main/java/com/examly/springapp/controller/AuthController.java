package com.examly.springapp.controller;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.RevokedToken;
import com.examly.springapp.model.Role;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.RevokedTokenRepository;
import com.examly.springapp.repository.RoleRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private RevokedTokenRepository revokedTokenRepository;

    // ---------------- Registration ----------------
@PostMapping("/register")
public ResponseEntity<?> register(@RequestBody RegisterRequest registerRequest) {
    // ...
    String requestedRole = registerRequest.getRole();

    // Change the validation to check for the ROLE_ prefix
    if (requestedRole == null || (!requestedRole.equalsIgnoreCase("ROLE_APPLICANT") && !requestedRole.equalsIgnoreCase("ROLE_REVIEWER"))) {
        return ResponseEntity.badRequest().body("Invalid or missing role. Must be 'ROLE_APPLICANT' or 'ROLE_REVIEWER'.");
    }

    String roleToAssign = requestedRole; // No need to prepend "ROLE_" anymore

    User user = new User();
    user.setUsername(registerRequest.getUsername());
    user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));

    Role userRole = roleRepository.findByName(roleToAssign)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleToAssign));

    user.setRoles(new HashSet<>(Collections.singletonList(userRole)));
    System.out.println("Role to be assigned: " + userRole.getName());

    userRepository.save(user);
    return ResponseEntity.ok("User registered successfully as " + roleToAssign + "!");
}





    // ---------------- Login ----------------
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        Optional<User> existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser.isPresent()) {
            boolean matches = passwordEncoder.matches(user.getPassword(), existingUser.get().getPassword());
            if (matches) {
                // Extract role names for JWT
                Set<String> roleNames = new HashSet<>();
                existingUser.get().getRoles().forEach(r -> roleNames.add(r.getName()));

                // Generate tokens
                String accessToken = jwtUtil.generateToken(existingUser.get().getUsername(), roleNames);
                String refreshToken = jwtUtil.generateRefreshToken(existingUser.get().getUsername());

                return ResponseEntity.ok(Map.of(
                        "accessToken", accessToken,
                        "refreshToken", refreshToken
                ));
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }

    // ---------------- Logout ----------------
    @PostMapping("/logout")
    public ResponseEntity<String> logout(@RequestHeader("Authorization") String token,
                                         @RequestBody Map<String, String> request) {
        token = token.substring(7);
        revokedTokenRepository.save(new RevokedToken(token));

        String refreshToken = request.get("refreshToken");
        if (refreshToken != null) {
            revokedTokenRepository.save(new RevokedToken(refreshToken));
        }

        return ResponseEntity.ok("Logged out successfully.");
    }

    // ---------------- Refresh Token ----------------
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, String> request) {
        String refreshToken = request.get("refreshToken");

        if (refreshToken == null || jwtUtil.isTokenExpired(refreshToken)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid or expired refresh token.");
        }

        String username = jwtUtil.getUsernameFromToken(refreshToken);
        Optional<User> user = userRepository.findByUsername(username);

        if (user.isPresent()) {
            Set<String> roleNames = new HashSet<>();
            user.get().getRoles().forEach(r -> roleNames.add(r.getName()));

            String newAccessToken = jwtUtil.generateToken(user.get().getUsername(), roleNames);
            return ResponseEntity.ok(Map.of("accessToken", newAccessToken));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found.");
        }
    }
}
