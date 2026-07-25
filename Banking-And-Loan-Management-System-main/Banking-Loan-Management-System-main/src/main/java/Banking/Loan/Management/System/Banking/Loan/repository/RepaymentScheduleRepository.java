package Banking.Loan.Management.System.Banking.Loan.repository;


import Banking.Loan.Management.System.Banking.Loan.entity.RepaymentSchedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RepaymentScheduleRepository extends JpaRepository<RepaymentSchedule, Long> {

    List<RepaymentSchedule> findByLoanLoanId(Long loanId);
}
