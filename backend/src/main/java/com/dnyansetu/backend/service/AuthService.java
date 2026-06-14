package com.dnyansetu.backend.service;

import com.dnyansetu.backend.dto.AuthResponse;
import com.dnyansetu.backend.dto.LoginRequest;
import com.dnyansetu.backend.dto.RegisterRequest;
import com.dnyansetu.backend.entity.Admin;
import com.dnyansetu.backend.entity.Student;
import com.dnyansetu.backend.exception.BadRequestException;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.AdminRepository;
import com.dnyansetu.backend.repository.StudentRepository;
import com.dnyansetu.backend.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public Student registerStudent(RegisterRequest request) {
        if (request.getPhone() != null && !request.getPhone().trim().isEmpty()) {
            Optional<Student> preOpt = studentRepository.findByPhone(request.getPhone());
            if (preOpt.isPresent()) {
                Student existing = preOpt.get();
                if (existing.getRegistered()) {
                    throw new BadRequestException("Phone number is already in use");
                }
                Optional<Student> emailOpt = studentRepository.findByEmail(request.getEmail());
                if (emailOpt.isPresent() && !emailOpt.get().getStudentId().equals(existing.getStudentId())) {
                    throw new BadRequestException("Email address is already in use");
                }
                if (adminRepository.findByEmail(request.getEmail()).isPresent()) {
                    throw new BadRequestException("Email address is already in use");
                }
                existing.setFullName(request.getFullName());
                existing.setEmail(request.getEmail());
                existing.setPassword(passwordEncoder.encode(request.getPassword()));
                existing.setRegistered(true);
                existing.setStatus(Student.StudentStatus.ACTIVE);
                return studentRepository.save(existing);
            }
        }

        if (studentRepository.existsByEmail(request.getEmail()) || adminRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new BadRequestException("Email address is already in use");
        }
        if (request.getPhone() != null && studentRepository.existsByPhone(request.getPhone())) {
            throw new BadRequestException("Phone number is already in use");
        }

        Student student = new Student();
        student.setFullName(request.getFullName());
        student.setEmail(request.getEmail());
        student.setPhone(request.getPhone());
        student.setPassword(passwordEncoder.encode(request.getPassword()));
        student.setStatus(Student.StudentStatus.ACTIVE);
        student.setRegistered(true);

        return studentRepository.save(student);
    }

    public AuthResponse login(LoginRequest request) {
        // Automatically check if database has raw password for default admin, and update it to BCrypt
        Optional<Admin> adminOpt = adminRepository.findByEmail(request.getEmail());
        if (adminOpt.isPresent()) {
            Admin admin = adminOpt.get();
            // If the password is not yet hashed with BCrypt, hash it on-demand for smooth transition
            if (!admin.getPassword().startsWith("$2a$") && !admin.getPassword().startsWith("$2b$")) {
                if (admin.getPassword().equals(request.getPassword())) {
                    admin.setPassword(passwordEncoder.encode(admin.getPassword()));
                    adminRepository.save(admin);
                }
            }
        }

        // Same for students (just in case)
        Optional<Student> studentOpt = studentRepository.findByEmail(request.getEmail());
        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            if (!student.getPassword().startsWith("$2a$") && !student.getPassword().startsWith("$2b$")) {
                if (student.getPassword().equals(request.getPassword())) {
                    student.setPassword(passwordEncoder.encode(student.getPassword()));
                    studentRepository.save(student);
                }
            }
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        String token = tokenProvider.generateToken(authentication);

        if (adminOpt.isPresent()) {
            Admin admin = adminOpt.get();
            return new AuthResponse(token, admin.getEmail(), admin.getFullName(), "admin", admin.getAdminId());
        } else {
            Student student = studentOpt.orElseThrow(() -> new ResourceNotFoundException("User not found"));
            return new AuthResponse(token, student.getEmail(), student.getFullName(), "student", student.getStudentId());
        }
    }

    public void forgotPassword(String email) {
        boolean exists = studentRepository.existsByEmail(email) || adminRepository.findByEmail(email).isPresent();
        if (!exists) {
            throw new ResourceNotFoundException("No account found with this email");
        }
        // In real app: Send OTP email. For this local setup, it is simulated.
    }

    public void resetPassword(String email, String newPassword) {
        Optional<Admin> adminOpt = adminRepository.findByEmail(email);
        if (adminOpt.isPresent()) {
            Admin admin = adminOpt.get();
            admin.setPassword(passwordEncoder.encode(newPassword));
            adminRepository.save(admin);
            return;
        }

        Optional<Student> studentOpt = studentRepository.findByEmail(email);
        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            student.setPassword(passwordEncoder.encode(newPassword));
            studentRepository.save(student);
            return;
        }

        throw new ResourceNotFoundException("No account found with this email");
    }
}
