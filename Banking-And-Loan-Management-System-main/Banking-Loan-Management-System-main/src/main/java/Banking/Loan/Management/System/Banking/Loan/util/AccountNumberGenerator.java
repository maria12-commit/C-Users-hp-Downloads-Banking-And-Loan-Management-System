package Banking.Loan.Management.System.Banking.Loan.util;

import Banking.Loan.Management.System.Banking.Loan.repository.AccountRepository;
import org.springframework.stereotype.Component;

import java.util.concurrent.ThreadLocalRandom;

@Component
public class AccountNumberGenerator {

    private final AccountRepository accountRepository;

    public AccountNumberGenerator(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public String generate() {
        String candidate;
        int attempts = 0;
        do {
            candidate = "ACC" + (100000000L + ThreadLocalRandom.current().nextLong(899999999L));
            attempts++;
            if (attempts > 50) {
                candidate = "ACC" + System.currentTimeMillis() % 1000000000L;
                break;
            }
        } while (accountRepository.existsByAccountNumber(candidate));
        return candidate;
    }
}
