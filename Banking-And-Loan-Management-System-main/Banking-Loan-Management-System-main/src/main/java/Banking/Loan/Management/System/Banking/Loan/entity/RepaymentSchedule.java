package Banking.Loan.Management.System.Banking.Loan.entity;

import Banking.Loan.Management.System.Banking.Loan.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name="repayment_schedule")
@Data
@NoArgsConstructor
public class RepaymentSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long repaymentId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="loan_id")
    private Loan loan;

    private Integer installmentNumber;

    private LocalDate dueDate;

    @Column(precision = 18,scale = 2)
    private BigDecimal installmentAmount;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;

    private LocalDate paymentDate;
}
