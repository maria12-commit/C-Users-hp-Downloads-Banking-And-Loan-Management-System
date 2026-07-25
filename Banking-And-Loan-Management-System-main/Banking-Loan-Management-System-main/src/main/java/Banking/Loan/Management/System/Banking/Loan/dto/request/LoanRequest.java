package Banking.Loan.Management.System.Banking.Loan.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
public class LoanRequest {

    @NotNull(message = "Loan amount is required")
    @DecimalMin(value = "1.00", message = "Loan amount must be at least 1.00")
    private BigDecimal loanAmount;

    @NotNull(message = "Duration months is required")
    @Min(value = 1, message = "Duration must be at least 1 month")
    private Integer durationMonths;
}