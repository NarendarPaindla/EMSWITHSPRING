package com.example.ems.controller;

import com.example.ems.dto.ApplyReq;
import com.example.ems.dto.StatusReq;
import com.example.ems.model.LeaveRequest;
import com.example.ems.service.LeaveService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService service;

    public LeaveController(LeaveService service){ this.service = service; }

    // EMPLOYEE
    @PostMapping
    public ResponseEntity<LeaveRequest> apply(@Valid @RequestBody ApplyReq req) {
        return ResponseEntity.ok(
                service.apply(req.getEmployeeId(), req.getStartDate(), req.getEndDate(), req.getReason())
        );
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> myLeaves(@PathVariable Long employeeId) {
        return service.myLeaves(employeeId);
    }

    // MANAGER
    @GetMapping("/manager/{managerId}")
    public List<LeaveRequest> teamLeaves(@PathVariable Long managerId){
        return service.leavesForManager(managerId);
    }

    @PatchMapping("/{leaveId}/status")
    public ResponseEntity<LeaveRequest> setStatus(@PathVariable Long leaveId, @Valid @RequestBody StatusReq req){
        return ResponseEntity.ok(service.setStatus(leaveId, req.getStatus()));
    }

    // ADMIN
    @GetMapping public List<LeaveRequest> all(){ return service.all(); }
    @GetMapping("/{id}") public LeaveRequest one(@PathVariable Long id){ return service.byId(id); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){
        service.delete(id); return ResponseEntity.noContent().build();
    }
}
