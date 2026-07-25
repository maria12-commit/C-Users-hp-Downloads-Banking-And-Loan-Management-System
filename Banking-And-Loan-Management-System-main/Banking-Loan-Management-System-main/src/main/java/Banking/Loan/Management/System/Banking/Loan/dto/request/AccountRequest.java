package Banking.Loan.Management.System.Banking.Loan.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
public class AccountRequest {

    @NotNull(message = "user id is not null")
    private Long userId;

    @NotNull(message = "initialBalance is not null")
    @DecimalMin("0.00")
    private BigDecimal initialBalance;
}
