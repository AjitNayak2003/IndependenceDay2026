package in.sp.main.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import in.sp.main.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    // Login using email
    Optional<User> findByEmail(String email);

    // Used by JWT authentication
    Optional<User> findByUsername(String username);

    // Registration validation
    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}