package Banking.Loan.Management.System.Banking.Loan.repository;
import Banking.Loan.Management.System.Banking.Loan.entity.Loan;
import Banking.Loan.Management.System.Banking.Loan.enums.LoanStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LoanRepository extends JpaRepository<Loan,Long> {

    List<Loan> findByUserUserId(Long userId);

    List<Loan> findByStatus(LoanStatus status);

    boolean existsByLoanNumber(String loanNumber);

}
