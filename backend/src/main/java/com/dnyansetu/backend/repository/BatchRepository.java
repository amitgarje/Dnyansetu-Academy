package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BatchRepository extends JpaRepository<Batch, Integer> {
    List<Batch> findByCourseCourseId(Integer courseId);
}
