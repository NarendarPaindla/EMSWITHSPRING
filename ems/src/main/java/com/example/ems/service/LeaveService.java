package com.example.ems.service;

import com.example.ems.model.*;
import com.example.ems.repository.LeaveRequestRepository;
import com.example.ems.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service @Transactional
public class LeaveService {
    private final LeaveRequestRepository leaves;
    private final UserRepository users;

    public LeaveService(LeaveRequestRepository leaves, UserRepository users) {
        this.leaves = leaves; this.users = users;
    }

    public LeaveRequest apply(Long employeeId, Long managerId, LocalDate start, LocalDate end, String reason){
        if (end.isBefore(start)) throw new IllegalArgumentException("End date cannot be before start date");
        User emp = users.findById(employeeId).orElseThrow();

        // If a manager was chosen in the UI, verify it's actually a MANAGER and assign/update
        if (managerId != null) {
            User mgr = users.findById(managerId).orElseThrow(() -> new IllegalArgumentException("Manager not found"));
            if (mgr.getRole() != Role.MANAGER) throw new IllegalArgumentException("Selected user is not a MANAGER");
            if (emp.getManagerId() == null || !managerId.equals(emp.getManagerId())) {
                emp.setManagerId(managerId);
                users.save(emp);
            }
        } else if (emp.getManagerId() == null) {
            // If employee has no manager on file and none provided, force selection
            throw new IllegalArgumentException("Please select a manager.");
        }

        LeaveRequest lr = new LeaveRequest(null, emp, start, end, reason, LeaveStatus.PENDING);
        return leaves.save(lr);
    }

    public List<LeaveRequest> myLeaves(Long employeeId){ return leaves.findByEmployee_Id(employeeId); }
    public List<LeaveRequest> leavesForManager(Long managerId){ return leaves.findByEmployee_ManagerId(managerId); }
    public LeaveRequest setStatus(Long leaveId, LeaveStatus status){
        LeaveRequest lr = leaves.findById(leaveId).orElseThrow();
        lr.setStatus(status);
        return leaves.save(lr);
    }
    public List<LeaveRequest> all(){ return leaves.findAll(); }
    public LeaveRequest byId(Long id){ return leaves.findById(id).orElseThrow(); }
    public void delete(Long id){ leaves.deleteById(id); }
}
