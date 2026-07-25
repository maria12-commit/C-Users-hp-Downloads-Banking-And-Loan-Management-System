package Banking.Loan.Management.System.Banking.Loan.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponse {

    private Long transactionId;

    private String transactionType;

    private String accountNumber;

    private String destinationAccount;

    private BigDecimal amount;

    private String description;

    private LocalDateTime transactionDate;
}