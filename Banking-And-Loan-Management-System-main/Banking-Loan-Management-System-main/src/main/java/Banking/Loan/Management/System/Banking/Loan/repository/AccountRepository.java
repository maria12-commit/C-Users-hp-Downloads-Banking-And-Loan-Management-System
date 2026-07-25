package Banking.Loan.Management.System.Banking.Loan.repository;

import Banking.Loan.Management.System.Banking.Loan.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface AccountRepository extends JpaRepository<Account, Long> {

    Optional<Account> findByAccountNumber(String accountNumber);

    List<Account> findByUserUserId(Long userId);

    boolean existsByAccountNumber(String accountNumber);

}
