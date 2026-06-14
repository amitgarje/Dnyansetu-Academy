package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TestResultRepository extends JpaRepository<TestResult, Integer> {
    List<TestResult> findByStudentStudentId(Integer studentId);
}
