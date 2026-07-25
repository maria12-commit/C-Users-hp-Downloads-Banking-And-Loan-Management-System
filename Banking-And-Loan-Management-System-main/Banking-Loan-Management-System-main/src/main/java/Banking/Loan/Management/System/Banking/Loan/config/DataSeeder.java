package Banking.Loan.Management.System.Banking.Loan.config;

import Banking.Loan.Management.System.Banking.Loan.entity.*;
import Banking.Loan.Management.System.Banking.Loan.enums.*;
import Banking.Loan.Management.System.Banking.Loan.repository.*;
import Banking.Loan.Management.System.Banking.Loan.util.AccountNumberGenerator;
import Banking.Loan.Management.System.Banking.Loan.util.LoanNumberGenerator;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final LoanRepository loanRepository;
    private final TransactionRepository transactionRepository;
    private final RepaymentScheduleRepository repaymentScheduleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AccountNumberGenerator accountNumberGenerator;
    private final LoanNumberGenerator loanNumberGenerator;
    private final JdbcTemplate jdbcTemplate;

    public DataSeeder(RoleRepository roleRepository, UserRepository userRepository,
                      AccountRepository accountRepository, LoanRepository loanRepository,
                      TransactionRepository transactionRepository,
                      RepaymentScheduleRepository repaymentScheduleRepository,
                      PasswordEncoder passwordEncoder,
                      AccountNumberGenerator accountNumberGenerator,
                      LoanNumberGenerator loanNumberGenerator,
                      JdbcTemplate jdbcTemplate) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.accountRepository = accountRepository;
        this.loanRepository = loanRepository;
        this.transactionRepository = transactionRepository;
        this.repaymentScheduleRepository = repaymentScheduleRepository;
        this.passwordEncoder = passwordEncoder;
        this.accountNumberGenerator = accountNumberGenerator;
        this.loanNumberGenerator = loanNumberGenerator;
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) throws Exception {
        truncateAllTablesAndResetSequences();
        seedRoles();
        seedUsers();
        seedAccounts();
        seedLoansAndRepayments();
        seedTransactions();
    }

    private void truncateAllTablesAndResetSequences() {
        jdbcTemplate.execute("SET session_replication_role = 'replica'");
        try {
            jdbcTemplate.execute("TRUNCATE TABLE repayment_schedule, transactions, loans, accounts, users, roles RESTART IDENTITY CASCADE");
        } finally {
            jdbcTemplate.execute("SET session_replication_role = 'origin'");
        }
    }

    private void seedRoles() {
        for (RoleType roleType : RoleType.values()) {
            if (roleRepository.findByRoleName(roleType).isEmpty()) {
                Role role = new Role();
                role.setRoleName(roleType);
                role.setDescription(roleType + " role");
                roleRepository.save(role);
            }
        }
    }

    private void seedUsers() {
        Role adminRole = roleRepository.findByRoleName(RoleType.ADMIN).orElseThrow();
        Role officerRole = roleRepository.findByRoleName(RoleType.LOAN_OFFICER).orElseThrow();
        Role customerRole = roleRepository.findByRoleName(RoleType.CUSTOMER).orElseThrow();

        if (userRepository.findByEmail("admin@bank.com").isEmpty()) {
            User admin = new User();
            admin.setFullName("Admin User");
            admin.setEmail("admin@bank.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(adminRole);
            admin.setPhone("+1234567890");
            userRepository.save(admin);
        }

        if (userRepository.findByEmail("officer@bank.com").isEmpty()) {
            User officer = new User();
            officer.setFullName("Loan Officer");
            officer.setEmail("officer@bank.com");
            officer.setPassword(passwordEncoder.encode("officer123"));
            officer.setRole(officerRole);
            officer.setPhone("+0987654321");
            userRepository.save(officer);
        }

        if (userRepository.findByEmail("Anuu@bank.com").isEmpty()) {
            User officer2 = new User();
            officer2.setFullName("Anuu ");
            officer2.setEmail("Anuu@bank.com");
            officer2.setPassword(passwordEncoder.encode("Anuu123"));
            officer2.setRole(officerRole);
            officer2.setPhone("+2345678901");
            userRepository.save(officer2);
        }

        if (userRepository.findByEmail("maria@bank.com").isEmpty()) {
            User officer3 = new User();
            officer3.setFullName("maria");
            officer3.setEmail("maria@bank.com");
            officer3.setPassword(passwordEncoder.encode("maria123"));
            officer3.setRole(officerRole);
            officer3.setPhone("+3456789012");
            userRepository.save(officer3);
        }

        if (userRepository.findByEmail("FaraxCali@bank.com").isEmpty()) {
            User officer4 = new User();
            officer4.setFullName("FaraxCali");
            officer4.setEmail("FaraxCali@bank.com");
            officer4.setPassword(passwordEncoder.encode("FaraxCali123"));
            officer4.setRole(officerRole);
            officer4.setPhone("+4567890123");
            userRepository.save(officer4);
        }

        if (userRepository.findByEmail("customer@bank.com").isEmpty()) {
            User customer = new User();
            customer.setFullName("Customer User");
            customer.setEmail("customer@bank.com");
            customer.setPassword(passwordEncoder.encode("customer123"));
            customer.setRole(customerRole);
            customer.setPhone("+1122334455");
            userRepository.save(customer);
        }

        if (userRepository.findByEmail("cumar@bank.com").isEmpty()) {
            User c = new User();
            c.setFullName("cumar");
            c.setEmail("cumar@bank.com");
            c.setPassword(passwordEncoder.encode("customer123"));
            c.setRole(customerRole);
            c.setPhone("+5678901234");
            userRepository.save(c);
        }

        if (userRepository.findByEmail("Bile@bank.com").isEmpty()) {
            User c = new User();
            c.setFullName("Mohamed bile");
            c.setEmail("Bile@bank.com");
            c.setPassword(passwordEncoder.encode("mohamed123"));
            c.setRole(customerRole);
            c.setPhone("+6789012345");
            userRepository.save(c);
        }

        if (userRepository.findByEmail("ali@bank.com").isEmpty()) {
            User c = new User();
            c.setFullName("ali");
            c.setEmail("ali@bank.com");
            c.setPassword(passwordEncoder.encode("ali123"));
            c.setRole(customerRole);
            c.setPhone("+7890123456");
            userRepository.save(c);
        }

        if (userRepository.findByEmail("amina@bank.com").isEmpty()) {
            User c = new User();
            c.setFullName("Amina Muse");
            c.setEmail("amina@bank.com");
            c.setPassword(passwordEncoder.encode("amina123"));
            c.setRole(customerRole);
            c.setPhone("+8901234567");
            userRepository.save(c);
        }
    }

    private void seedAccounts() {
        User admin = userRepository.findByEmail("admin@bank.com").orElseThrow();
        User customer = userRepository.findByEmail("customer@bank.com").orElseThrow();
        User cumar = userRepository.findByEmail("cumar@bank.com").orElseThrow();
        User mohamed = userRepository.findByEmail("Bile@bank.com").orElseThrow();
        User ali = userRepository.findByEmail("ali@bank.com").orElseThrow();
        User amina = userRepository.findByEmail("amina@bank.com").orElseThrow();

        List<Account> toSave = new ArrayList<>();

        toSave.addAll(ensureAccount(admin, new BigDecimal("2311.00")));
        toSave.addAll(ensureAccount(customer, new BigDecimal("100.00")));
        toSave.addAll(ensureAccount(cumar, new BigDecimal("900.00")));
        toSave.addAll(ensureAccount(mohamed, new BigDecimal("3001.50")));
        toSave.addAll(ensureAccount(ali, new BigDecimal("608.50")));
        toSave.addAll(ensureAccount(amina, new BigDecimal("5100.00")));

        toSave.addAll(ensureMinAccounts(customer, 8, new BigDecimal("250.00"), List.of(
                new BigDecimal("100.00"),
                new BigDecimal("520.75"),
                new BigDecimal("1240.00"),
                new BigDecimal("75.30"),
                new BigDecimal("3000.00"),
                new BigDecimal("680.20"),
                new BigDecimal("15000.00")
        )));

        if (!toSave.isEmpty()) {
            accountRepository.saveAll(toSave);
        }
    }

    private List<Account> ensureMinAccounts(User user, int minCount, BigDecimal defaultBalance, List<BigDecimal> extraBalances) {
        List<Account> existing = accountRepository.findByUserUserId(user.getUserId());
        List<Account> result = new ArrayList<>();
        int needed = minCount - existing.size();
        if (needed <= 0) {
            return result;
        }
        for (int i = 0; i < needed; i++) {
            BigDecimal bal;
            if (existing.isEmpty() && i == 0) {
                bal = defaultBalance;
            } else if (extraBalances != null && i < extraBalances.size()) {
                bal = extraBalances.get(i);
            } else {
                bal = defaultBalance;
            }
            result.add(createAccount(user, bal));
        }
        return result;
    }

    private List<Account> ensureAccount(User user, BigDecimal minBalance) {
        List<Account> existing = accountRepository.findByUserUserId(user.getUserId());
        List<Account> result = new ArrayList<>();
        if (existing.isEmpty()) {
            result.add(createAccount(user, minBalance));
        } else {
            for (Account acc : existing) {
                if (acc.getBalance() == null || acc.getBalance().compareTo(minBalance) < 0) {
                    acc.setBalance(minBalance);
                    result.add(acc);
                }
            }
        }
        return result;
    }

    private Account createAccount(User user, BigDecimal balance) {
        Account account = new Account();
        String accNum;
        do {
            accNum = accountNumberGenerator.generate();
        } while (accountRepository.existsByAccountNumber(accNum));
        account.setAccountNumber(accNum);
        account.setBalance(balance);
        account.setStatus(AccountStatus.ACTIVE);
        account.setUser(user);
        return account;
    }

    private void seedLoansAndRepayments() {
        if (loanRepository.count() == 0) {
            User cumar = userRepository.findByEmail("cumar@bank.com").orElseThrow();
            User mohamed = userRepository.findByEmail("Bile@bank.com").orElseThrow();
            User ali = userRepository.findByEmail("ali@bank.com").orElseThrow();
            User amina = userRepository.findByEmail("amina@bank.com").orElseThrow();

            List<Loan> loans = new ArrayList<>();

            loans.add(createLoan(mohamed, new BigDecimal("5000.00"), 5.0, 12, LoanStatus.APPROVED));
            loans.add(createLoan(amina, new BigDecimal("10000.00"), 7.5, 24, LoanStatus.APPROVED));
            loans.add(createLoan(cumar, new BigDecimal("2500.00"), 4.5, 6, LoanStatus.REJECTED));
            loans.add(createLoan(ali, new BigDecimal("7500.00"), 6.0, 18, LoanStatus.APPROVED));
            loans.add(createLoan(mohamed, new BigDecimal("15000.00"), 8.0, 36, LoanStatus.REJECTED));
            loans.add(createLoan(amina, new BigDecimal("3000.00"), 5.5, 12, LoanStatus.REJECTED));
            loans.add(createLoan(ali, new BigDecimal("8000.00"), 7.0, 24, LoanStatus.PAID));

            List<Loan> savedLoans = loanRepository.saveAll(loans);
            for (Loan loan : savedLoans) {
                if (loan.getStatus() == LoanStatus.APPROVED || loan.getStatus() == LoanStatus.PAID) {
                    generateRepaymentSchedule(loan);
                }
            }
        }
    }

    private Loan createLoan(User user, BigDecimal amount, double rate, int months, LoanStatus status) {
        Loan loan = new Loan();
        String ln;
        int attempts = 0;
        do {
            ln = loanNumberGenerator.generate();
            attempts++;
        } while (loanRepository.existsByLoanNumber(ln) && attempts < 50);
        if (loanRepository.existsByLoanNumber(ln)) {
            ln = "LN-" + System.currentTimeMillis();
        }
        loan.setLoanNumber(ln);
        loan.setUser(user);
        loan.setLoanAmount(amount);
        loan.setInterestRate(rate);
        loan.setDurationMonths(months);
        BigDecimal interest = amount.multiply(BigDecimal.valueOf(rate))
                .multiply(BigDecimal.valueOf(months))
                .divide(BigDecimal.valueOf(100 * 12), 2, RoundingMode.HALF_UP);
        loan.setTotalRepayment(amount.add(interest));
        loan.setStatus(status);
        loan.setApplicationDate(LocalDate.now().minusDays(months * 5 + 10));
        if (status == LoanStatus.APPROVED || status == LoanStatus.PAID) {
            loan.setApprovalDate(LocalDate.now().minusDays(months * 5));
        }
        return loan;
    }

    private void generateRepaymentSchedule(Loan loan) {
        int months = loan.getDurationMonths();
        BigDecimal perInstallment = loan.getTotalRepayment()
                .divide(BigDecimal.valueOf(months), 2, RoundingMode.HALF_UP);
        List<RepaymentSchedule> schedules = new ArrayList<>();
        LocalDate approvalDate = loan.getApprovalDate() != null ? loan.getApprovalDate() : LocalDate.now();

        for (int i = 1; i <= months; i++) {
            RepaymentSchedule rs = new RepaymentSchedule();
            rs.setLoan(loan);
            rs.setInstallmentNumber(i);
            rs.setDueDate(approvalDate.plusMonths(i));
            rs.setInstallmentAmount(perInstallment);
            if (loan.getStatus() == LoanStatus.PAID) {
                rs.setPaymentStatus(PaymentStatus.PAID);
                rs.setPaymentDate(rs.getDueDate().minusDays(1));
            } else {
                rs.setPaymentStatus(LocalDate.now().isAfter(rs.getDueDate()) ? PaymentStatus.OVERDUE : PaymentStatus.PENDING);
                if (rs.getPaymentStatus() == PaymentStatus.PAID) {
                    rs.setPaymentDate(LocalDate.now().minusDays(i));
                }
            }
            schedules.add(rs);
        }
        repaymentScheduleRepository.saveAll(schedules);
    }

    private void seedTransactions() {
        List<Account> accounts = accountRepository.findAll();
        List<Transaction> txns = new ArrayList<>();
        int descCounter = 1;
        boolean addedAny = false;

        for (Account acc : accounts) {
            boolean hasTx = !transactionRepository.findByAccountAccountId(acc.getAccountId()).isEmpty();
            if (!hasTx && acc.getBalance().compareTo(BigDecimal.ZERO) > 0) {
                Transaction deposit = new Transaction();
                deposit.setTransactionType(TransactionType.DEPOSIT);
                deposit.setAmount(acc.getBalance());
                deposit.setDescription("Initial deposit " + descCounter++);
                deposit.setAccount(acc);
                txns.add(deposit);
                addedAny = true;
            }
        }

        if (transactionRepository.count() == 0 && accounts.size() >= 2) {
            Transaction transferOut = new Transaction();
            transferOut.setTransactionType(TransactionType.TRANSFER_OUT);
            transferOut.setAmount(new BigDecimal("100.00"));
            transferOut.setAccount(accounts.get(0));
            transferOut.setDestinationAccount(accounts.get(1).getAccountNumber());
            transferOut.setDescription("Transfer to friend");
            txns.add(transferOut);

            Transaction transferIn = new Transaction();
            transferIn.setTransactionType(TransactionType.TRANSFER_IN);
            transferIn.setAmount(new BigDecimal("100.00"));
            transferIn.setAccount(accounts.get(1));
            transferIn.setDestinationAccount(accounts.get(0).getAccountNumber());
            transferIn.setDescription("Transfer received");
            txns.add(transferIn);
            addedAny = true;
        }

        if (addedAny && !txns.isEmpty()) {
            transactionRepository.saveAll(txns);
        }
    }
}
