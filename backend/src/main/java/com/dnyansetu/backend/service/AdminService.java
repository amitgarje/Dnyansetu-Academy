package com.dnyansetu.backend.service;

import com.dnyansetu.backend.dto.StatsResponseDTO;
import com.dnyansetu.backend.entity.*;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AdminService {

    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private CourseRepository courseRepository;
    @Autowired
    private BatchRepository batchRepository;
    @Autowired
    private LectureRepository lectureRepository;
    @Autowired
    private NoteRepository noteRepository;
    @Autowired
    private TestRepository testRepository;
    @Autowired
    private QuestionRepository questionRepository;
    @Autowired
    private PaymentRepository paymentRepository;
    @Autowired
    private ContactMessageRepository contactMessageRepository;
    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Statistics
    public StatsResponseDTO getDashboardStats() {
        StatsResponseDTO dto = new StatsResponseDTO();
        dto.setTotalStudents(studentRepository.count());
        dto.setTotalCourses(courseRepository.count());
        dto.setTotalBatches(batchRepository.count());
        dto.setTotalLectures(lectureRepository.count());
        dto.setTotalNotes(noteRepository.count());
        dto.setTotalTests(testRepository.count());
        dto.setTotalPayments(paymentRepository.count());
        dto.setTotalContactMessages(contactMessageRepository.count());
        return dto;
    }

    // Student CRUD
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
    }

    public Student createStudent(Student student) {
        if (student.getEmail() == null || student.getEmail().trim().isEmpty()) {
            student.setEmail(student.getPhone() + "@dnyansetu.temp");
        }
        String rawPassword = student.getPassword();
        if (rawPassword == null || rawPassword.trim().isEmpty()) {
            rawPassword = "123456";
        }
        student.setPassword(passwordEncoder.encode(rawPassword));
        student.setRegistered(false);
        return studentRepository.save(student);
    }

    public Student updateStudent(Integer id, Student studentDetails) {
        Student student = getStudentById(id);
        student.setFullName(studentDetails.getFullName());
        student.setEmail(studentDetails.getEmail());
        student.setPhone(studentDetails.getPhone());
        if (studentDetails.getPassword() != null && !studentDetails.getPassword().trim().isEmpty()) {
            student.setPassword(passwordEncoder.encode(studentDetails.getPassword()));
        }
        if (studentDetails.getStatus() != null) {
            student.setStatus(studentDetails.getStatus());
        }
        if (studentDetails.getVisibleCourses() != null) {
            student.setVisibleCourses(studentDetails.getVisibleCourses());
        }
        if (studentDetails.getRegistered() != null) {
            student.setRegistered(studentDetails.getRegistered());
        }
        return studentRepository.save(student);
    }

    public void deleteStudent(Integer id) {
        studentRepository.deleteById(id);
    }

    // Course CRUD
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public Course createCourseWithFile(String courseName, String description, String duration, java.math.BigDecimal fees, String status, String deadline, org.springframework.web.multipart.MultipartFile file) {
        Course course = new Course();
        course.setCourseName(courseName);
        course.setDescription(description);
        course.setDuration(duration);
        course.setFees(fees);
        course.setStatus(Course.CourseStatus.valueOf(status));
        if (deadline != null && !deadline.trim().isEmpty()) {
            course.setDeadline(java.time.LocalDate.parse(deadline));
        }

        if (file != null && !file.isEmpty()) {
            String relativePath = saveUploadedFile(file, "courses");
            course.setThumbnail(relativePath);
        } else {
            course.setThumbnail("https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400");
        }
        return courseRepository.save(course);
    }

    public Course updateCourseWithFile(Integer id, String courseName, String description, String duration, java.math.BigDecimal fees, String status, String deadline, org.springframework.web.multipart.MultipartFile file) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        course.setCourseName(courseName);
        course.setDescription(description);
        course.setDuration(duration);
        course.setFees(fees);
        course.setStatus(Course.CourseStatus.valueOf(status));
        if (deadline != null && !deadline.trim().isEmpty()) {
            course.setDeadline(java.time.LocalDate.parse(deadline));
        } else {
            course.setDeadline(null);
        }

        if (file != null && !file.isEmpty()) {
            String relativePath = saveUploadedFile(file, "courses");
            course.setThumbnail(relativePath);
        }
        return courseRepository.save(course);
    }

    private String saveUploadedFile(org.springframework.web.multipart.MultipartFile file, String subfolder) {
        try {
            String uploadDirString = "./uploads";
            java.nio.file.Path uploadPath = java.nio.file.Paths.get(uploadDirString, subfolder);
            if (!java.nio.file.Files.exists(uploadPath)) {
                java.nio.file.Files.createDirectories(uploadPath);
            }
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = java.util.UUID.randomUUID().toString() + extension;
            java.nio.file.Path filePath = uploadPath.resolve(filename);
            java.nio.file.Files.copy(file.getInputStream(), filePath);
            return "/uploads/" + subfolder + "/" + filename;
        } catch (java.io.IOException e) {
            throw new RuntimeException("Failed to store file: " + e.getMessage());
        }
    }

    public Course updateCourse(Integer id, Course courseDetails) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        course.setCourseName(courseDetails.getCourseName());
        course.setDescription(courseDetails.getDescription());
        course.setDuration(courseDetails.getDuration());
        course.setFees(courseDetails.getFees());
        course.setThumbnail(courseDetails.getThumbnail());
        course.setStatus(courseDetails.getStatus());
        return courseRepository.save(course);
    }

    public void deleteCourse(Integer id) {
        courseRepository.deleteById(id);
    }

    // Batch CRUD
    public List<Batch> getAllBatches() {
        return batchRepository.findAll();
    }

    public Batch createBatch(Batch batch) {
        return batchRepository.save(batch);
    }

    public Batch updateBatch(Integer id, Batch batchDetails) {
        Batch batch = batchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        batch.setBatchName(batchDetails.getBatchName());
        batch.setStartDate(batchDetails.getStartDate());
        batch.setEndDate(batchDetails.getEndDate());
        batch.setBatchStatus(batchDetails.getBatchStatus());
        if (batchDetails.getCourse() != null) {
            batch.setCourse(batchDetails.getCourse());
        }
        return batchRepository.save(batch);
    }

    public void deleteBatch(Integer id) {
        batchRepository.deleteById(id);
    }

    // Lecture CRUD
    public List<Lecture> getAllLectures() {
        return lectureRepository.findAll();
    }

    public Lecture createLecture(Lecture lecture) {
        return lectureRepository.save(lecture);
    }

    public Lecture createLectureWithFile(String lectureTitle, Integer batchId, Integer lectureOrder, String duration, Boolean isLive, String liveUrl, org.springframework.web.multipart.MultipartFile file) {
        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        Lecture lecture = new Lecture();
        lecture.setLectureTitle(lectureTitle);
        lecture.setBatch(batch);
        lecture.setLectureOrder(lectureOrder);
        lecture.setDuration(duration);
        lecture.setIsLive(isLive != null ? isLive : false);
        lecture.setLiveUrl(liveUrl);

        if (file != null && !file.isEmpty()) {
            String relativePath = saveUploadedFile(file, "lectures");
            lecture.setVideoUrl(relativePath);
        }
        return lectureRepository.save(lecture);
    }

    public Lecture updateLectureWithFile(Integer id, String lectureTitle, Integer batchId, Integer lectureOrder, String duration, Boolean isLive, String liveUrl, org.springframework.web.multipart.MultipartFile file) {
        Lecture lecture = lectureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lecture not found"));
        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        lecture.setLectureTitle(lectureTitle);
        lecture.setBatch(batch);
        lecture.setLectureOrder(lectureOrder);
        lecture.setDuration(duration);
        lecture.setIsLive(isLive != null ? isLive : false);
        lecture.setLiveUrl(liveUrl);

        if (file != null && !file.isEmpty()) {
            String relativePath = saveUploadedFile(file, "lectures");
            lecture.setVideoUrl(relativePath);
        }
        return lectureRepository.save(lecture);
    }

    public Lecture updateLecture(Integer id, Lecture lectureDetails) {
        Lecture lecture = lectureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lecture not found"));
        lecture.setLectureTitle(lectureDetails.getLectureTitle());
        lecture.setVideoUrl(lectureDetails.getVideoUrl());
        lecture.setLectureOrder(lectureDetails.getLectureOrder());
        lecture.setDuration(lectureDetails.getDuration());
        if (lectureDetails.getBatch() != null) {
            lecture.setBatch(lectureDetails.getBatch());
        }
        return lectureRepository.save(lecture);
    }

    public void deleteLecture(Integer id) {
        lectureRepository.deleteById(id);
    }

    // Note CRUD
    public List<Note> getAllNotes() {
        return noteRepository.findAll();
    }

    public Note createNote(Note note) {
        return noteRepository.save(note);
    }

    public Note updateNote(Integer id, Note noteDetails) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));
        note.setTitle(noteDetails.getTitle());
        note.setPdfUrl(noteDetails.getPdfUrl());
        if (noteDetails.getBatch() != null) {
            note.setBatch(noteDetails.getBatch());
        }
        return noteRepository.save(note);
    }

    public void deleteNote(Integer id) {
        noteRepository.deleteById(id);
    }

    // Test CRUD
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    public Test createTest(Test test) {
        return testRepository.save(test);
    }

    public Test updateTest(Integer id, Test testDetails) {
        Test test = testRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Test not found"));
        test.setTestName(testDetails.getTestName());
        test.setTotalMarks(testDetails.getTotalMarks());
        test.setTestDate(testDetails.getTestDate());
        if (testDetails.getBatch() != null) {
            test.setBatch(testDetails.getBatch());
        }
        return testRepository.save(test);
    }

    public void deleteTest(Integer id) {
        testRepository.deleteById(id);
    }

    // Question CRUD
    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }

    public Question createQuestion(Question question) {
        return questionRepository.save(question);
    }

    public Question updateQuestion(Integer id, Question questionDetails) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));
        question.setQuestionText(questionDetails.getQuestionText());
        question.setOptionA(questionDetails.getOptionA());
        question.setOptionB(questionDetails.getOptionB());
        question.setOptionC(questionDetails.getOptionC());
        question.setOptionD(questionDetails.getOptionD());
        question.setCorrectAnswer(questionDetails.getCorrectAnswer());
        return questionRepository.save(question);
    }

    public void deleteQuestion(Integer id) {
        questionRepository.deleteById(id);
    }

    // Enrollments CRUD
    public Enrollment enrollStudent(Integer studentId, Integer batchId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        if (enrollmentRepository.existsByStudentStudentIdAndBatchBatchId(studentId, batchId)) {
            throw new IllegalArgumentException("Student is already enrolled in this batch");
        }
        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setBatch(batch);
        return enrollmentRepository.save(enrollment);
    }
}
