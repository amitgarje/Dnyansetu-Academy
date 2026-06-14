package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Lecture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LectureRepository extends JpaRepository<Lecture, Integer> {
    List<Lecture> findByBatchBatchIdOrderByLectureOrderAsc(Integer batchId);
}
