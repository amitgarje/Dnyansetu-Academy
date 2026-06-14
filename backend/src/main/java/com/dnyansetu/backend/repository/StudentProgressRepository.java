package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.StudentProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentProgressRepository extends JpaRepository<StudentProgress, Integer> {
    List<StudentProgress> findByStudentStudentId(Integer studentId);
    Optional<StudentProgress> findByStudentStudentIdAndLectureLectureId(Integer studentId, Integer lectureId);
}
