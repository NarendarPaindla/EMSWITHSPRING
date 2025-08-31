package com.example.ems.repository;

import com.example.ems.model.LeaveRequest;
import com.example.ems.model.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest,Long> {
    List<LeaveRequest> findByEmployee_Id(Long employeeId);
    List<LeaveRequest> findByEmployee_ManagerId(Long managerId);
    List<LeaveRequest> findByStatus(LeaveStatus status);
}
