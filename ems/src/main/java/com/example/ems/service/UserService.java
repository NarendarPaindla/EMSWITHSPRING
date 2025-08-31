package com.example.ems.service;

import com.example.ems.model.Role;
import com.example.ems.model.User;
import com.example.ems.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service @Transactional
public class UserService {
    private final UserRepository repo;
    public UserService(UserRepository repo){this.repo=repo;}

    public User create(User u){
        if (repo.existsByEmailIgnoreCase(u.getEmail()))
            throw new IllegalArgumentException("Email already exists");
        return repo.save(u);
    }
    public User update(Long id, User incoming){
        User u = repo.findById(id).orElseThrow();
        u.setFullName(incoming.getFullName());
        u.setEmail(incoming.getEmail());
        if (incoming.getPassword()!=null && !incoming.getPassword().isBlank()) u.setPassword(incoming.getPassword());
        u.setRole(incoming.getRole());
        u.setManagerId(incoming.getManagerId());
        return repo.save(u);
    }
    public void delete(Long id){ repo.deleteById(id); }
    public List<User> all(){ return repo.findAll(); }
    public User byId(Long id){ return repo.findById(id).orElseThrow(); }
    public List<User> employeesOfManager(Long managerId){ return repo.findByManagerId(managerId); }

    // "login" with no security: just match email+password (plain-text)
    public User login(String email, String password){
        User u = repo.findByEmailIgnoreCase(email).orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));
        if(!u.getPassword().equals(password)) throw new IllegalArgumentException("Invalid email or password");
        return u;
    }
     public List<User> byRole(Role role){ return repo.findByRole(role); }
}
