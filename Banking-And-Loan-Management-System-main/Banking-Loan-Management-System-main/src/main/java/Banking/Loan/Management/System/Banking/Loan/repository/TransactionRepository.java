package Banking.Loan.Management.System.Banking.Loan.repository;

import Banking.Loan.Management.System.Banking.Loan.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByAccountAccountId(Long accountId);

    List<Transaction> findByAccountAccountNumber(String accountNumber);

    List<Transaction> findByAccountAccountIdIn(List<Long> accountIds);

}
