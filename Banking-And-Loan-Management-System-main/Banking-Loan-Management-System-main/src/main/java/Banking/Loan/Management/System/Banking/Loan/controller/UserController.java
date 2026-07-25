package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateProfileRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateUserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.UserResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.UserRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.UserService;
import jakarta.validation.Valid;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(originPatterns = "*", allowCredentials = "true", allowedHeaders = "*",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS, RequestMethod.PATCH})
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;

    public UserController(UserService userService, UserRepository userRepository) {
        this.userService = userService;
        this.userRepository = userRepository;
    }

    @PostMapping
    public UserResponse create(@Valid @RequestBody UserRequest request) {

        return userService.createUser(request);
    }

    @GetMapping
    public List<UserResponse> getAll(Authentication authentication) {

        if (!isAdminOrOfficer(authentication)) {
            throw new AccessDeniedException("Only admins and loan officers can view all users");
        }

        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public UserResponse getById(@PathVariable Long id, Authentication authentication) {

        requireSelfOrAdmin(id, authentication);

        return userService.getUserById(id);
    }

    @PutMapping("/{id}")
    public UserResponse update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateUserRequest request,
            Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can update user records");
        }

        return userService.updateUser(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id, Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can delete users");
        }

        userService.deleteUser(id);
    }

    @PutMapping("/profile/{id}")
    public UserResponse updateProfile(
            @PathVariable Long id,
            @Valid @RequestBody UpdateProfileRequest request,
            Authentication authentication) {

        requireSelfOrAdmin(id, authentication);

        return userService.updateProfile(id, request);
    }

    // ================= Helper methods =================

    private boolean isAdmin(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
    }

    private boolean isAdminOrOfficer(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN")
                        || a.getAuthority().equals("ROLE_LOAN_OFFICER"));
    }

    private void requireSelfOrAdmin(Long requestedId, Authentication authentication) {

        if (isAdmin(authentication)) {
            return;
        }

        String email = authentication.getName();

        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (currentUser.getUserId().equals(requestedId)) {
            return;
        }

        User requestedUser = userRepository.findById(requestedId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (currentUser.getEmail() != null && requestedUser.getEmail() != null
                && currentUser.getEmail().equalsIgnoreCase(requestedUser.getEmail())) {
            return;
        }

        throw new AccessDeniedException("You can only access your own data");
    }
}