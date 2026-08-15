package in.sp.main.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    private static final Logger logger =
            LoggerFactory.getLogger(EmailServiceImpl.class);

    private final JavaMailSender mailSender;

    public EmailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void sendCredentialEmail(
            String toEmail,
            String username) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);

        message.setSubject(
                "Your India 2026 Account"
        );

        message.setText(
                "Hello " + username + ",\n\n"
                + "Your account has been created successfully.\n\n"
                + "You can now login using your registered "
                + "username and password.\n\n"
                + "For security reasons, your password is "
                + "not included in this email.\n\n"
                + "Regards,\n"
                + "India 2026 Team 🇮🇳"
        );

        try {

            mailSender.send(message);

            logger.info(
                    "Credential email sent successfully to: {}",
                    toEmail
            );

        } catch (Exception ex) {

            logger.error(
                    "Failed to send credential email to: {}",
                    toEmail,
                    ex
            );

            throw new RuntimeException(
                    "Failed to send credential email",
                    ex
            );
        }
    }

    @Override
    @Async
    public void sendWelcomeEmail(
            String toEmail,
            String username) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);

        message.setSubject(
                "🇮🇳 Welcome to India 2026"
        );

        message.setText(
                "Hello " + username + ",\n\n"
                + "Welcome to our India 2026 "
                + "Independence Day experience! 🇮🇳\n\n"
                + "Your account has been created "
                + "successfully.\n\n"
                + "You can now login and begin "
                + "your journey through India's "
                + "history, present and future.\n\n"
                + "15 August 2026\n"
                + "Our Freedom. Our History. "
                + "Our Future.\n\n"
                + "Jai Hind! 🇮🇳\n\n"
                + "India 2026 Team"
        );

        try {

            mailSender.send(message);

            logger.info(
                    "Welcome email sent successfully to: {}",
                    toEmail
            );

        } catch (Exception ex) {

            logger.error(
                    "Failed to send welcome email to: {}",
                    toEmail,
                    ex
            );

            throw new RuntimeException(
                    "Failed to send welcome email",
                    ex
            );
        }
    }
}