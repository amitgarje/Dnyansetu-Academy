package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.LiveClass;
import com.dnyansetu.backend.entity.LiveClassStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LiveClassRepository extends JpaRepository<LiveClass, Integer> {
    List<LiveClass> findByBatch_BatchId(Integer batchId);
    List<LiveClass> findByBatch_BatchIdAndStatus(Integer batchId, LiveClassStatus status);
}
