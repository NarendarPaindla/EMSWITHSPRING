package com.example.ems.controller;

import com.example.ems.dto.LoginReq;
import com.example.ems.model.User;
import com.example.ems.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService users;

    public AuthController(UserService users){ this.users = users; }

    @PostMapping("/signup")
    public ResponseEntity<User> signup(@Valid @RequestBody User user) {
        return ResponseEntity.ok(users.create(user));
    }

    @PostMapping("/login")
    public ResponseEntity<User> login(@Valid @RequestBody LoginReq req) {
        return ResponseEntity.ok(users.login(req.getEmail(), req.getPassword()));
    }
}
