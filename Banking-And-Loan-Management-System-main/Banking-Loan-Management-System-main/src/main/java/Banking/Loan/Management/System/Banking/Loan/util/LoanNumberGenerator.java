package Banking.Loan.Management.System.Banking.Loan.util;

import Banking.Loan.Management.System.Banking.Loan.repository.LoanRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.concurrent.ThreadLocalRandom;

@Component
public class LoanNumberGenerator {

    private final LoanRepository loanRepository;

    public LoanNumberGenerator(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    public String generate() {
        String date = LocalDate.now().toString().replace("-", "");
        String candidate;
        int attempts = 0;
        do {
            long suffix = 1000L + ThreadLocalRandom.current().nextInt(8999);
            candidate = "LN-" + date + "-" + suffix;
            attempts++;
            if (attempts > 50) {
                suffix = System.currentTimeMillis() % 1000000L;
                candidate = "LN-" + date + "-" + suffix;
                break;
            }
        } while (loanRepository.existsByLoanNumber(candidate));
        return candidate;
    }
}
