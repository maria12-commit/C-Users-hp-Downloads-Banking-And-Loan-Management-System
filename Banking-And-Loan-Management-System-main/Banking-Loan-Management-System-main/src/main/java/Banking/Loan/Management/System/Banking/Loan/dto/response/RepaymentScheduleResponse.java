package Banking.Loan.Management.System.Banking.Loan.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RepaymentScheduleResponse {

    private Long id;
    private String dueDate;
    private BigDecimal amount;
    private String status;
    private Long loanId;
}
