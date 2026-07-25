package Banking.Loan.Management.System.Banking.Loan.entity;
import Banking.Loan.Management.System.Banking.Loan.enums.LoanStatus;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "loans")
@Data
@NoArgsConstructor
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long loanId;

    @Column(nullable = false, unique = true)
    private String loanNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal loanAmount;

    @Column(nullable = false)
    private Double interestRate;

    @Column(nullable = false)
    private Integer durationMonths;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal totalRepayment;

    @Enumerated(EnumType.STRING)
    private LoanStatus status;

    private LocalDate applicationDate;

    private LocalDate approvalDate;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "loan",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<RepaymentSchedule> repaymentSchedules = new ArrayList<>();

    @PrePersist
    public void prePersist(){

        createdAt = LocalDateTime.now();

        applicationDate = LocalDate.now();

        status = LoanStatus.PENDING;

    }
}
