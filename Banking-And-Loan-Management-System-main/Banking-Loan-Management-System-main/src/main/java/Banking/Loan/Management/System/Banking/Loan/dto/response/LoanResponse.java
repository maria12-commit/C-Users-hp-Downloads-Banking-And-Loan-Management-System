package Banking.Loan.Management.System.Banking.Loan.dto.response;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
public class LoanResponse {

    private Long loanId;

    private String loanNumber;

    private String customer;

    private BigDecimal loanAmount;

    private Double interestRate;

    private Integer durationMonths;

    private BigDecimal totalRepayment;

    private String status;

    private LocalDate applicationDate;

    private LocalDate approvalDate;
}
