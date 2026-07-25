package Banking.Loan.Management.System.Banking.Loan.service.interfaces;

import Banking.Loan.Management.System.Banking.Loan.dto.request.AccountRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.AccountResponse;

import java.math.BigDecimal;
import java.util.List;

public interface AccountService {

    AccountResponse createAccount(AccountRequest request);

    AccountResponse getAccount(Long id);

    List<AccountResponse> getAllAccounts();

    List<AccountResponse> getAccountsByUser(Long userId);

    AccountResponse deposit(Long accountId, BigDecimal amount);

    AccountResponse withdraw(Long accountId, BigDecimal amount);

    AccountResponse closeAccount(Long accountId);

    AccountResponse activateAccount(Long id);

}
