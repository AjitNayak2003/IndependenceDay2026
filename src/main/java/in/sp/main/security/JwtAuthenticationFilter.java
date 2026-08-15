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
    // IGNORE PUBLIC REQUESTS
    // =====================================

    @Override
    protected boolean shouldNotFilter(
            HttpServletRequest request) {

        String path =
                request.getServletPath();


        return path.equals("/")
                || path.equals("/favicon.ico")
                || path.endsWith(".html")
                || path.startsWith("/css/")
                || path.startsWith("/js/")
                || path.startsWith("/images/")
                || path.startsWith("/audio/")
                || path.startsWith("/api/auth/");
    }


    // =====================================
    // JWT FILTER
    // =====================================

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

                if ("jwtToken".equals(
                        cookie.getName())) {

                    jwtToken =
                            cookie.getValue();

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

                jwtToken = null;
                username = null;
            }
        }


        // =====================================
        // 4. AUTHENTICATE USER
        // =====================================

        if (username != null &&
                SecurityContextHolder
                        .getContext()
                        .getAuthentication() == null) {

            try {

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


            } catch (Exception ex) {

                /*
                 * User may have been deleted
                 * or JWT may be invalid.
                 *
                 * Do not crash the request.
                 */

                logger.debug(
                        "Could not authenticate JWT user"
                );

                SecurityContextHolder
                        .clearContext();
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