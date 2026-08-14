package in.sp.main.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import in.sp.main.security.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.jwtAuthenticationFilter =
                jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // ==========================
                // PUBLIC ENTRY
                // ==========================

                .requestMatchers(
                    "/",
                    "/index.html",
                    "/register.html",
                    "/login.html",
                    "/logout.html",
                    "/profile.html"
                ).permitAll()


                // ==========================
                // PUBLIC STATIC FILES
                // ==========================

                .requestMatchers(
                    "/css/**",
                    "/js/**",
                    "/images/**",
                    "/audio/**",
                    "/favicon.ico"
                ).permitAll()


                // ==========================
                // AUTH APIs
                // ==========================

                .requestMatchers(
                	    "/api/auth/**"
                	).permitAll()

                	.requestMatchers(
                	    "/api/user/**"
                	).authenticated()

                	.anyRequest().authenticated()
            )

            .formLogin(form -> form.disable())

            .httpBasic(basic -> basic.disable());


        // JWT filter
        http.addFilterBefore(
            jwtAuthenticationFilter,
            UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }


    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }
}