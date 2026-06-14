package com.dnyansetu.backend.service;

import com.dnyansetu.backend.dto.TestSubmissionDTO;
import com.dnyansetu.backend.entity.Question;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.entity.Test;
import com.dnyansetu.backend.entity.TestResult;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.QuestionRepository;
import com.dnyansetu.backend.repository.StudentRepository;
import com.dnyansetu.backend.repository.TestResultRepository;
import com.dnyansetu.backend.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private TestResultRepository testResultRepository;

    @Autowired
    private StudentRepository studentRepository;

    public List<Test> getTestsByBatch(Integer batchId) {
        return testRepository.findByBatchBatchId(batchId);
    }

    public List<Question> getQuestionsForTest(Integer testId) {
        return questionRepository.findByTestTestId(testId);
    }

    public TestResult submitTest(Integer studentId, Integer testId, TestSubmissionDTO submission) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new ResourceNotFoundException("Test not found"));

        List<Question> questions = questionRepository.findByTestTestId(testId);
        Map<Integer, String> correctAnswers = questions.stream()
                .collect(Collectors.toMap(Question::getQuestionId, Question::getCorrectAnswer));

        int correctCount = 0;
        for (TestSubmissionDTO.Answer answer : submission.getAnswers()) {
            String correct = correctAnswers.get(answer.getQuestionId());
            if (correct != null && correct.trim().equalsIgnoreCase(answer.getChosenAnswer().trim())) {
                correctCount++;
            }
        }

        // Calculate score: Scale correctCount by marks per question, or simply correct count as marks
        // Let's assume each question is 1 mark, or scale it to total_marks.
        int totalQuestions = questions.size();
        int finalScore = correctCount;
        if (totalQuestions > 0 && test.getTotalMarks() != null) {
            double marksPerQuestion = (double) test.getTotalMarks() / totalQuestions;
            finalScore = (int) Math.round(correctCount * marksPerQuestion);
        }

        TestResult result = new TestResult();
        result.setStudent(student);
        result.setTest(test);
        result.setScore(finalScore);

        return testResultRepository.save(result);
    }

    public List<TestResult> getTestHistory(Integer studentId) {
        return testResultRepository.findByStudentStudentId(studentId);
    }
}
