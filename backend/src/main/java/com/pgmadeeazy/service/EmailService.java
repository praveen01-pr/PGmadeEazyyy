package com.pgmadeeazy.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private TemplateEngine templateEngine;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${app.frontend-url:https://p-gmade-eazyyy.vercel.app}")
    private String frontendUrl;

    public void sendRegistrationEmail(String to, String name, String userType) {
        new Thread(() -> {
            try {
                logger.info("Attempting to send email to: {}", to);
                
                String baseUrl = frontendUrl.endsWith("/")
                    ? frontendUrl.substring(0, frontendUrl.length() - 1)
                    : frontendUrl;

                Context context = new Context();
                context.setVariable("name", name);
                context.setVariable("userType", userType);
                context.setVariable("loginUrl", baseUrl + "/login");

                String emailContent = templateEngine.process("registration-email", context);
                logger.debug("Generated email content: {}", emailContent);

                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

                helper.setFrom(fromEmail);
                helper.setTo(to);
                helper.setSubject("Welcome to PG Made Easy!");
                helper.setText(emailContent, true);

                mailSender.send(message);
                logger.info("Email sent successfully to: {}", to);
            } catch (Exception e) {
                logger.error("Failed to send email to: {}. Registration will proceed.", to, e);
            }
        }).start();
    }
} 