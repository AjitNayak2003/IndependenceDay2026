package in.sp.main.service;

import in.sp.main.dto.LoginRequest;
import in.sp.main.dto.LoginResponse;
import in.sp.main.dto.RegisterRequest;
import in.sp.main.entity.User;

public interface UserService {

    User registerUser(RegisterRequest request);

    LoginResponse loginUser(LoginRequest request);

    User getUserById(Long id);

    void deleteUser(Long id);
}