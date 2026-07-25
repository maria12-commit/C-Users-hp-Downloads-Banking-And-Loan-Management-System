package Banking.Loan.Management.System.Banking.Loan.config;

import Banking.Loan.Management.System.Banking.Loan.util.JwtAuthFilter;
import Banking.Loan.Management.System.Banking.Loan.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public JwtAuthFilter jwtAuthFilter(JwtUtil jwtUtil) {
        return new JwtAuthFilter(jwtUtil);
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http, JwtAuthFilter jwtAuthFilter) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll()
                        .anyRequest().authenticated()
                )
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint((HttpServletRequest request, HttpServletResponse response, AuthenticationException authException) -> {
                            System.out.println("[SECURITY] 401 AuthenticationEntryPoint triggered for "
                                    + request.getMethod() + " " + request.getRequestURI()
                                    + " cause=" + (authException != null ? authException.getClass().getSimpleName() + ": " + authException.getMessage() : "none"));
                            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                            response.setContentType("application/json");
                            response.getWriter().write("{\"error\":\"Unauthorized\",\"message\":\""
                                    + (authException != null ? authException.getMessage() : "No authentication") + "\"}");
                        })
                        .accessDeniedHandler((HttpServletRequest request, HttpServletResponse response, org.springframework.security.access.AccessDeniedException accessDeniedException) -> {
                            System.out.println("[SECURITY] 403 AccessDeniedHandler triggered for "
                                    + request.getMethod() + " " + request.getRequestURI()
                                    + " user=" + (org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication() != null
                                    ? org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getPrincipal()
                                    : "anonymous")
                                    + " authorities=" + (org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication() != null
                                    ? org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getAuthorities()
                                    : "[]")
                                    + " cause=" + (accessDeniedException != null ? accessDeniedException.getClass().getSimpleName() + ": " + accessDeniedException.getMessage() : "none"));
                            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                            response.setContentType("application/json");
                            response.getWriter().write("{\"error\":\"Forbidden\",\"message\":\""
                                    + (accessDeniedException != null ? accessDeniedException.getMessage() : "Access denied") + "\",\"authorities\":"
                                    + (org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication() != null
                                    ? "\"" + org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getAuthorities() + "\""
                                    : "\"[]\"") + "}");
                        })
                )
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOriginPatterns(List.of("http://localhost:*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("Authorization", "Content-Type"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
