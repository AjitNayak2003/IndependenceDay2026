package in.sp.main.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import in.sp.main.entity.User;
import in.sp.main.repository.UserRepository;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }


    @GetMapping("/profile")
    public Map<String, String> getProfile(
            Authentication authentication) {

        String username =
                authentication.getName();

        User user =
                userRepository
                    .findByUsername(username)
                    .orElseThrow(() ->
                        new RuntimeException(
                            "User not found"
                        )
                    );


        return Map.of(
            "username", user.getUsername(),
            "email", user.getEmail(),
            "role", user.getRole()
        );
    }
}