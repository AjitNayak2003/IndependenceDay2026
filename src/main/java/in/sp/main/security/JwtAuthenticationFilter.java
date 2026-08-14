package in.sp.main.security;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import in.sp.main.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserDetailsService userDetailsService) {

        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }


    // =====================================
    // IGNORE PUBLIC RESOURCES
    // =====================================

    @Override
    protected boolean shouldNotFilter(
            HttpServletRequest request) {

        String path = request.getServletPath();

        return path.startsWith("/css/")
                || path.startsWith("/js/")
                || path.startsWith("/images/")
                || path.startsWith("/audio/")
                || path.equals("/")
                || path.equals("/favicon.ico")
                || path.endsWith(".html");
    }


    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {


        String jwtToken = null;
        String username = null;


        // =====================================
        // 1. CHECK AUTHORIZATION HEADER
        // =====================================

        final String authHeader =
                request.getHeader("Authorization");

        if (authHeader != null &&
                authHeader.startsWith("Bearer ")) {

            jwtToken =
                    authHeader.substring(7);
        }


        // =====================================
        // 2. CHECK JWT COOKIE
        // =====================================

        if (jwtToken == null &&
                request.getCookies() != null) {

            for (Cookie cookie :
                    request.getCookies()) {

                if ("jwtToken".equals(cookie.getName())) {

                    jwtToken = cookie.getValue();

                    break;
                }
            }
        }


        // =====================================
        // 3. EXTRACT USERNAME
        // =====================================

        if (jwtToken != null) {

            try {

                username =
                        jwtService.extractUsername(
                                jwtToken
                        );

            } catch (Exception ex) {

                logger.debug(
                        "Invalid JWT token"
                );
            }
        }


        // =====================================
        // 4. AUTHENTICATE USER
        // =====================================

        if (username != null &&
                SecurityContextHolder
                        .getContext()
                        .getAuthentication() == null) {


            UserDetails userDetails =
                    userDetailsService
                            .loadUserByUsername(
                                    username
                            );


            if (jwtService.validateToken(
                    jwtToken,
                    userDetails.getUsername())) {


                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );


                authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request)
                );


                SecurityContextHolder
                        .getContext()
                        .setAuthentication(
                                authentication
                        );
            }
        }


        // =====================================
        // 5. CONTINUE REQUEST
        // =====================================

        filterChain.doFilter(
                request,
                response
        );
    }
}