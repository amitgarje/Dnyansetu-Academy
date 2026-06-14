package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TestRepository extends JpaRepository<Test, Integer> {
    List<Test> findByBatchBatchId(Integer batchId);
}
