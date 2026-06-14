package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    List<Payment> findByStudentStudentId(Integer studentId);
    boolean existsByUtrNumber(String utrNumber);
}
