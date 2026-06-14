package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.Lecture;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.StudentProgress;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.LectureRepository;
import com.dnyansetu.backend.repository.StudentProgressRepository;
import com.dnyansetu.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class LectureService {

    @Autowired
    private LectureRepository lectureRepository;

    @Autowired
    private StudentProgressRepository progressRepository;

    @Autowired
    private StudentRepository studentRepository;

    public List<Lecture> getLecturesByBatch(Integer batchId) {
        return lectureRepository.findByBatchBatchIdOrderByLectureOrderAsc(batchId);
    }

    public StudentProgress markAsWatched(Integer studentId, Integer lectureId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Lecture lecture = lectureRepository.findById(lectureId)
                .orElseThrow(() -> new ResourceNotFoundException("Lecture not found"));

        Optional<StudentProgress> progressOpt = progressRepository
                .findByStudentStudentIdAndLectureLectureId(studentId, lectureId);

        StudentProgress progress;
        if (progressOpt.isPresent()) {
            progress = progressOpt.get();
        } else {
            progress = new StudentProgress();
            progress.setStudent(student);
            progress.setLecture(lecture);
        }

        progress.setWatched(true);
        progress.setWatchedAt(LocalDateTime.now());
        return progressRepository.save(progress);
    }
}
