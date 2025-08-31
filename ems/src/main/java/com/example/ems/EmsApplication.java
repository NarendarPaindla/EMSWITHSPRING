package com.example.ems;

import com.example.ems.model.*;
import com.example.ems.repository.LeaveRequestRepository;
import com.example.ems.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EmsApplication {
    public static void main(String[] args) { SpringApplication.run(EmsApplication.class, args); }

    @Bean
    CommandLineRunner seed(UserRepository users, LeaveRequestRepository leaves) {
        return args -> {
            // Always seed these accounts (H2 in-memory resets each run; safe even otherwise)
            leaves.deleteAll();   // clear leaves first due to FK
            users.deleteAll();

            User admin = users.save(new User(null, "Paindla Narendar Reddy",
                    "narendar@hexa.com", "pass123", Role.ADMIN, null));

            User mgr = users.save(new User(null, "Vishnu Vardhan Reddy",
                    "vishnu@hexa.com", "pass123", Role.MANAGER, null));

            User e1 = users.save(new User(null, "Rohit",
                    "rohit@hexa.com", "pass123", Role.EMPLOYEE, mgr.getId()));

            User e2 = users.save(new User(null, "surya",
                    "surya@hexa.com", "pass123", Role.EMPLOYEE, null));

            User e3 = users.save(new User(null, "abhishek",
                    "abhishek@hexa.com", "pass123", Role.EMPLOYEE, mgr.getId()));
        };
    }
}
