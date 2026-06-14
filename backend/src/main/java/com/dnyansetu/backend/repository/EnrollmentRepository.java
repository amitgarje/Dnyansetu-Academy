package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Integer> {
    List<Enrollment> findByStudentStudentId(Integer studentId);
    Optional<Enrollment> findByStudentStudentIdAndBatchBatchId(Integer studentId, Integer batchId);
    boolean existsByStudentStudentIdAndBatchBatchId(Integer studentId, Integer batchId);
}
