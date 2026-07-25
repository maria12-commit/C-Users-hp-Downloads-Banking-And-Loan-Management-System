package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.LoginRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.RegisterRequest;
import Banking.Loan.Management.System.Banking.Loan.entity.Account;
import Banking.Loan.Management.System.Banking.Loan.entity.Role;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import Banking.Loan.Management.System.Banking.Loan.enums.AccountStatus;
import Banking.Loan.Management.System.Banking.Loan.enums.RoleType;
import Banking.Loan.Management.System.Banking.Loan.repository.AccountRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.RoleRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.UserRepository;
import Banking.Loan.Management.System.Banking.Loan.util.AccountNumberGenerator;
import Banking.Loan.Management.System.Banking.Loan.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AccountRepository accountRepository;
    private final AccountNumberGenerator accountNumberGenerator;

    public AuthController(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil,
            AccountRepository accountRepository,
            AccountNumberGenerator accountNumberGenerator
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.accountRepository = accountRepository;
        this.accountNumberGenerator = accountNumberGenerator;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.status(409).body("Email already registered");
        }

        Role customerRole = roleRepository.findByRoleName(RoleType.valueOf("CUSTOMER"))
                .orElseThrow(() -> new RuntimeException("CUSTOMER role not found, please seed roles table"));

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setRole(customerRole);

        userRepository.save(user);

        Account account = new Account();
        String accNum;
        do {
            accNum = accountNumberGenerator.generate();
        } while (accountRepository.existsByAccountNumber(accNum));
        account.setAccountNumber(accNum);
        account.setBalance(BigDecimal.ZERO);
        account.setStatus(AccountStatus.ACTIVE);
        account.setUser(user);
        accountRepository.save(account);

        String token = jwtUtil.generateToken(user.getEmail(), customerRole.getRoleName().toString());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("role", customerRole.getRoleName());
        response.put("userId", user.getUserId());
        response.put("fullName", user.getFullName());
        response.put("email", user.getEmail());

        return ResponseEntity.status(201).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElse(null);

        if (user == null ||
                !passwordEncoder.matches(request.getPassword(), user.getPassword())) {

            return ResponseEntity.status(401).body("Invalid credentials");
        }

        String role = String.valueOf(user.getRole().getRoleName());
        String token = jwtUtil.generateToken(user.getEmail(), role);

        Map<String, Object> response = new HashMap<>();

        response.put("token", token);
        response.put("role", user.getRole().getRoleName());
        response.put("userId", user.getUserId());
        response.put("fullName", user.getFullName());
        response.put("email", user.getEmail());

        return ResponseEntity.ok(response);
    }
}