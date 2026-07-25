package Banking.Loan.Management.System.Banking.Loan.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
public class TransactionRequest {

    @NotNull(message = "account id is not null")
    private Long accountId;

    @NotNull(message = "amount is not null")
    @DecimalMin("1.00")
    private BigDecimal amount;

    private String description;
}