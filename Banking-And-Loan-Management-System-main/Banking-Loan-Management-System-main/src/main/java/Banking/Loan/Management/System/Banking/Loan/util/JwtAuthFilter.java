package Banking.Loan.Management.System.Banking.Loan.util;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtAuthFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getRequestURI();
        System.out.println("[JWT AUTH FILTER] Incoming request: " + request.getMethod() + " " + path);

        //SKIP AUTH ENDPOINTS
        if (path.startsWith("/api/auth/")) {
            System.out.println("[JWT AUTH FILTER] Skipping auth for: " + path);
            filterChain.doFilter(request, response);
            return;
        }

        String authHeader = request.getHeader("Authorization");

        String token = null;
        String email = null;

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);
            System.out.println("[JWT AUTH FILTER] Token extracted for path=" + path + " tokenLen=" + (token != null ? token.length() : 0));

            try {
                email = jwtUtil.extractEmail(token);
                System.out.println("[JWT AUTH FILTER] Extracted email: " + email);
            } catch (Exception e) {
                System.out.println("[JWT AUTH FILTER] FAILED to extract email, returning 401 for path=" + path + " err=" + e.getMessage());
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }
        } else {
            System.out.println("[JWT AUTH FILTER] NO Authorization Bearer header found for path=" + path);
        }

        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            String role;
            try {
                role = jwtUtil.extractRole(token);
            } catch (Exception e) {
                System.out.println("[JWT AUTH FILTER] FAILED to extract role, returning 401 for path=" + path + " err=" + e.getMessage());
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }

            if (role == null || role.isEmpty()) {
                System.out.println("[JWT AUTH FILTER] Role was null/empty, returning 401 for path=" + path);
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }

            String formattedRole = role.startsWith("ROLE_") ? role : "ROLE_" + role;
            System.out.println("[JWT AUTH FILTER] Setting auth for email=" + email + " role(raw)=" + role + " role(formatted)=" + formattedRole + " for path=" + path);

            UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            List.of(new SimpleGrantedAuthority(formattedRole))
                    );

            authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request)
            );

            SecurityContextHolder.getContext().setAuthentication(authToken);
            System.out.println("[JWT AUTH FILTER] Authentication SET in SecurityContext: principal=" + SecurityContextHolder.getContext().getAuthentication().getPrincipal()
                    + " authorities=" + SecurityContextHolder.getContext().getAuthentication().getAuthorities()
                    + " isAuthenticated=" + SecurityContextHolder.getContext().getAuthentication().isAuthenticated()
                    + " [path=" + path + "]");
        } else if (email == null) {
            System.out.println("[JWT AUTH FILTER] No email parsed, SecurityContext auth will remain empty for path=" + path);
        } else {
            System.out.println("[JWT AUTH FILTER] Existing auth present: principal=" + SecurityContextHolder.getContext().getAuthentication().getPrincipal()
                    + " authorities=" + SecurityContextHolder.getContext().getAuthentication().getAuthorities()
                    + " [path=" + path + "]");
        }

        filterChain.doFilter(request, response);
    }
}