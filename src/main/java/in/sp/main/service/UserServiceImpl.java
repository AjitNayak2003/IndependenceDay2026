package in.sp.main.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import in.sp.main.dto.LoginRequest;
import in.sp.main.dto.LoginResponse;
import in.sp.main.dto.RegisterRequest;
import in.sp.main.entity.User;
import in.sp.main.exception.DuplicateUserException;
import in.sp.main.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final EmailService emailService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;


    public UserServiceImpl(
            UserRepository userRepository,
            EmailService emailService,
            JwtService jwtService,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.emailService = emailService;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }


    // =========================
    // REGISTER
    // =========================

    @Override
    public User registerUser(RegisterRequest request) {

        // Remove unnecessary spaces
        String username =
                request.getUsername().trim();

        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();


        // =========================
        // CHECK DUPLICATE USERNAME
        // =========================

        if (userRepository.existsByUsername(username)) {

            throw new DuplicateUserException(
                    "Username already exists"
            );
        }


        // =========================
        // CHECK DUPLICATE EMAIL
        // =========================

        if (userRepository.existsByEmail(email)) {

            throw new DuplicateUserException(
                    "Email already registered"
            );
        }


        // =========================
        // CREATE USER
        // =========================

        User user = new User();

        user.setUsername(username);

        user.setEmail(email);


        // Encrypt password before saving
        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole("USER");


        // =========================
        // SAVE USER
        // =========================

        User savedUser =
                userRepository.save(user);


        // =========================
        // SEND WELCOME EMAIL
        // =========================

        try {

            emailService.sendWelcomeEmail(
                    savedUser.getEmail(),
                    savedUser.getUsername()
            );

        } catch (Exception e) {

            // Registration should still succeed
            // even if email delivery fails.

            System.out.println(
                    "Welcome email could not be sent: "
                            + e.getMessage()
            );
        }


        return savedUser;
    }


    // =========================
    // LOGIN
    // =========================

    @Override
    public LoginResponse loginUser(
            LoginRequest request) {

        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Invalid email or password"
                                )
                        );


        // Compare entered password
        // with BCrypt encrypted password

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid email or password"
            );
        }


        // =========================
        // GENERATE JWT
        // =========================

        String token =
                jwtService.generateToken(
                        user.getUsername()
                );


        return new LoginResponse(token);
    }


    // =========================
    // GET USER BY ID
    // =========================

    @Override
    public User getUserById(Long id) {

        return userRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: "
                                        + id
                        )
                );
    }


    // =========================
    // DELETE USER
    // =========================

    @Override
    public void deleteUser(Long id) {

        User user =
                userRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found with id: "
                                                + id
                                )
                        );

        userRepository.delete(user);
    }
}