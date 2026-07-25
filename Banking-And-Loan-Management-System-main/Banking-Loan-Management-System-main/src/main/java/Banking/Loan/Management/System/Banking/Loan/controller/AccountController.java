package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.AccountRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.DepositRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.WithdrawRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.AccountResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.UserRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.AccountService;
import jakarta.validation.Valid;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;
    private final UserRepository userRepository;

    public AccountController(AccountService accountService, UserRepository userRepository){

        this.accountService = accountService;
        this.userRepository = userRepository;

    }

    @PostMapping
    public AccountResponse create(@Valid @RequestBody AccountRequest request, Authentication authentication){

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can create accounts");
        }

        return accountService.createAccount(request);

    }

    @GetMapping
    public List<AccountResponse> getAll(Authentication authentication){

        if (!isAdminOrOfficer(authentication)) {
            throw new AccessDeniedException("Only admins and loan officers can view all accounts");
        }

        return accountService.getAllAccounts();

    }

    @GetMapping("/{id}")
    public AccountResponse get(@PathVariable Long id, Authentication authentication){

        AccountResponse account = accountService.getAccount(id);

        requireOwnerOrAdmin(account.getAccountHolder(), authentication);

        return account;

    }

    @GetMapping("/user/{userId}")
    public List<AccountResponse> getByUser(@PathVariable Long userId, Authentication authentication){

        requireSelfOrAdmin(userId, authentication);

        return accountService.getAccountsByUser(userId);

    }

    @PutMapping("/{id}/deposit")
    public AccountResponse deposit(@PathVariable Long id,
                                   @RequestBody DepositRequest request,
                                   Authentication authentication){

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can deposit into accounts");
        }

        return accountService.deposit(id,request.getAmount());

    }


    @PutMapping("/{id}/close")
    public AccountResponse close(@PathVariable Long id, Authentication authentication){

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can close accounts");
        }

        return accountService.closeAccount(id);

    }

    @PutMapping("/{id}/activate")
    public AccountResponse activate(@PathVariable Long id, Authentication authentication){

        if (!isAdmin(authentication)) {
            throw new AccessDeniedException("Only admins can activate accounts");
        }

        return accountService.activateAccount(id);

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

    private void requireSelfOrAdmin(Long requestedUserId, Authentication authentication) {

        if (isAdmin(authentication)) {
            return;
        }

        String email = authentication.getName();

        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (currentUser.getUserId().equals(requestedUserId)) {
            return;
        }

        User requestedUser = userRepository.findById(requestedUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (currentUser.getEmail() != null && requestedUser.getEmail() != null
                && currentUser.getEmail().equalsIgnoreCase(requestedUser.getEmail())) {
            return;
        }

        throw new AccessDeniedException("You can only access your own accounts");
    }

    private void requireOwnerOrAdmin(String accountHolderName, Authentication authentication) {

        if (isAdmin(authentication)) {
            return;
        }

        String email = authentication.getName();

        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!currentUser.getFullName().equals(accountHolderName)) {
            throw new AccessDeniedException("You can only access your own account");
        }
    }
}