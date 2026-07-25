package Banking.Loan.Management.System.Banking.Loan.dto.response;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class AccountResponse {

    private Long accountId;

    private Long userId;

    private String accountNumber;

    private String accountHolder;

    private BigDecimal balance;

    private String status;

    private LocalDateTime createdAt;
}