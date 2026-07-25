package Banking.Loan.Management.System.Banking.Loan.service.impl;

import Banking.Loan.Management.System.Banking.Loan.dto.request.*;
import Banking.Loan.Management.System.Banking.Loan.dto.response.LoanResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.*;
import Banking.Loan.Management.System.Banking.Loan.enums.*;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.*;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.LoanService;
import Banking.Loan.Management.System.Banking.Loan.util.LoanNumberGenerator;
import org.modelmapper.ModelMapper;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.*;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class LoanServiceImpl implements LoanService {

    private final LoanRepository loanRepository;
    private final RepaymentScheduleRepository scheduleRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final LoanNumberGenerator loanNumberGenerator;
    private final ModelMapper modelMapper;
    private final AccountRepository accountRepository;

    public LoanServiceImpl(LoanRepository loanRepository,
                           RepaymentScheduleRepository scheduleRepository,
                           UserRepository userRepository, TransactionRepository transactionRepository,
                           LoanNumberGenerator loanNumberGenerator,
                           ModelMapper modelMapper, AccountRepository accountRepository) {

        this.loanRepository = loanRepository;
        this.scheduleRepository = scheduleRepository;
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
        this.loanNumberGenerator = loanNumberGenerator;
        this.modelMapper = modelMapper;
        this.accountRepository = accountRepository;
    }

    @Override
    public LoanResponse applyLoan(LoanRequest request) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Loan loan = new Loan();

        loan.setLoanNumber(loanNumberGenerator.generate());
        loan.setUser(user);
        loan.setLoanAmount(request.getLoanAmount());
        loan.setInterestRate(5.0);
        loan.setDurationMonths(request.getDurationMonths());
        loan.setStatus(LoanStatus.PENDING);
        loan.setTotalRepayment(BigDecimal.ZERO);

        return map(loanRepository.save(loan));
    }


    @Override

    public LoanResponse approveLoan(Long loanId, LoanApprovalRequest request) {

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found"));

        loan.setInterestRate(request.getInterestRate());
        loan.setStatus(LoanStatus.APPROVED);
        loan.setApprovalDate(LocalDate.now());

        BigDecimal interest = loan.getLoanAmount()
                .multiply(BigDecimal.valueOf(request.getInterestRate()))
                .multiply(BigDecimal.valueOf(loan.getDurationMonths()))
                .divide(BigDecimal.valueOf(100L * 12L), 2, RoundingMode.HALF_UP);

        loan.setTotalRepayment(
                loan.getLoanAmount().add(interest)
        );

        loanRepository.save(loan);

        // --- disburse funds into the user's account ---
        List<Account> userAccounts = accountRepository.findByUserUserId(loan.getUser().getUserId());

        Account account = userAccounts.stream()
                .filter(a -> a.getStatus() == AccountStatus.ACTIVE)
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("No active account found for user"));

        account.setBalance(account.getBalance().add(loan.getLoanAmount()));
        accountRepository.save(account);

        Transaction transaction = new Transaction();
        transaction.setTransactionType(TransactionType.DEPOSIT);
        transaction.setAmount(loan.getLoanAmount());
        transaction.setDescription("Loan disbursement - Loan #" + loan.getLoanNumber());
        transaction.setAccount(account);

        transactionRepository.save(transaction);
        // -------------------------------------------------

        generateSchedule(loan);

        return map(loan);
    }


    @Override
    public LoanResponse rejectLoan(Long loanId) {

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found"));

        loan.setStatus(LoanStatus.REJECTED);

        return map(loanRepository.save(loan));
    }


    @Override
    public LoanResponse payInstallment(LoanPaymentRequest request) {

        RepaymentSchedule schedule = scheduleRepository.findById(request.getRepaymentId())
                .orElseThrow(() -> new ResourceNotFoundException("Installment not found"));

        if (schedule.getPaymentStatus() == PaymentStatus.PAID) {
            throw new RuntimeException("Already paid");
        }

        schedule.setPaymentStatus(PaymentStatus.PAID);
        schedule.setPaymentDate(LocalDate.now());

        scheduleRepository.save(schedule);

        return map(schedule.getLoan());
    }

    @Override
    public void deleteLoan(Long id) {

        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        if (loan.getStatus() != LoanStatus.REJECTED) {
            throw new RuntimeException("Only rejected loans can be deleted");
        }

        loanRepository.delete(loan);
    }




    private void generateSchedule(Loan loan) {

        BigDecimal monthly = loan.getTotalRepayment()
                .divide(
                        BigDecimal.valueOf(loan.getDurationMonths()),
                        2,
                        RoundingMode.HALF_UP
                );

        LocalDate approvalDate = loan.getApprovalDate() != null ? loan.getApprovalDate() : LocalDate.now();

        for (int i = 1; i <= loan.getDurationMonths(); i++) {

            RepaymentSchedule schedule = new RepaymentSchedule();

            schedule.setLoan(loan);
            schedule.setInstallmentNumber(i);
            schedule.setDueDate(approvalDate.plusMonths(i));
            schedule.setInstallmentAmount(monthly);
            schedule.setPaymentStatus(PaymentStatus.PENDING);

            scheduleRepository.save(schedule);
        }
    }

    @Override
    public LoanResponse payLoan(Long id) {

        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        if (loan.getStatus() != LoanStatus.APPROVED) {
            throw new RuntimeException("Only approved loans can be paid");
        }

        loan.setStatus(LoanStatus.PAID);
        loanRepository.save(loan);

        return map(loan);
    }


    private LoanResponse map(Loan loan) {

        LoanResponse response = modelMapper.map(loan, LoanResponse.class);

        if (loan.getUser() != null) {
            response.setCustomer(loan.getUser().getFullName());
        }
        if (loan.getStatus() != null) {
            response.setStatus(loan.getStatus().name());
        }

        return response;
    }


    @Override
    public List<LoanResponse> getAllLoans() {

        return loanRepository.findAll()
                .stream()
                .map(this::map)
                .collect(Collectors.toList());
    }


    @Override
    public List<LoanResponse> getCustomerLoans(Long userId) {

        return loanRepository.findByUserUserId(userId)
                .stream()
                .map(this::map)
                .collect(Collectors.toList());
    }
}