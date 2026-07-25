package Banking.Loan.Management.System.Banking.Loan.service.impl;

import Banking.Loan.Management.System.Banking.Loan.dto.response.RepaymentScheduleResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.Loan;
import Banking.Loan.Management.System.Banking.Loan.entity.RepaymentSchedule;
import Banking.Loan.Management.System.Banking.Loan.enums.PaymentStatus;
import Banking.Loan.Management.System.Banking.Loan.repository.LoanRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.RepaymentScheduleRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.RepaymentScheduleService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class RepaymentScheduleServiceImpl implements RepaymentScheduleService {

    private final RepaymentScheduleRepository repository;
    private final LoanRepository loanRepository;

    public RepaymentScheduleServiceImpl(RepaymentScheduleRepository repository,
                                        LoanRepository loanRepository) {
        this.repository = repository;
        this.loanRepository = loanRepository;
    }

    @Override
    public List<RepaymentScheduleResponse> generateSchedule(Long loanId, int months) {

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        BigDecimal monthlyAmount =
                loan.getLoanAmount().divide(BigDecimal.valueOf(months), BigDecimal.ROUND_HALF_UP);

        LocalDate startDate = LocalDate.now();

        for (int i = 1; i <= months; i++) {

            RepaymentSchedule schedule = new RepaymentSchedule();

            schedule.setLoan(loan);
            schedule.setInstallmentNumber(i);
            schedule.setInstallmentAmount(monthlyAmount);
            schedule.setDueDate(startDate.plusMonths(i));
            schedule.setPaymentStatus(PaymentStatus.PENDING);

            repository.save(schedule);
        }

        return getByLoan(loanId);
    }

    @Override
    public List<RepaymentScheduleResponse> getByLoan(Long loanId) {

        return repository.findByLoanLoanId(loanId)
                .stream()
                .map(this::map)
                .toList();
    }

    @Override
    public RepaymentScheduleResponse markAsPaid(Long scheduleId) {

        RepaymentSchedule schedule = repository.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        schedule.setPaymentStatus(PaymentStatus.PAID);
        schedule.setPaymentDate(LocalDate.now());

        repository.save(schedule);

        return map(schedule);
    }

    private RepaymentScheduleResponse map(RepaymentSchedule schedule) {

        RepaymentScheduleResponse response = new RepaymentScheduleResponse();

        response.setId(schedule.getRepaymentId());
        response.setLoanId(schedule.getLoan().getLoanId());
        response.setDueDate(schedule.getDueDate().toString());
        response.setAmount(schedule.getInstallmentAmount());
        response.setStatus(schedule.getPaymentStatus().name());

        return response;
    }
}