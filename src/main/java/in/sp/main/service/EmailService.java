package in.sp.main.service;

public interface EmailService {

    void sendCredentialEmail(
            String toEmail,
            String username
    );

    void sendWelcomeEmail(
            String toEmail,
            String username
    );
}