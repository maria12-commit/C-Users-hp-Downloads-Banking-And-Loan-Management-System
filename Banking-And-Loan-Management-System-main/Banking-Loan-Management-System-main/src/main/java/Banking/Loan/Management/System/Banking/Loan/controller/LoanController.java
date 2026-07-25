package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanApprovalRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanPaymentRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.LoanResponse;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.LoanService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    // Get all loans
    @GetMapping
    public List<LoanResponse> getAll() {
        return loanService.getAllLoans();
    }

    // Apply for loan
    @PostMapping
    public LoanResponse apply(@Valid @RequestBody LoanRequest request) {
        return loanService.applyLoan(request);
    }

    // Approve loan
    @PutMapping("/{loanId}/approve")
    public LoanResponse approve(
            @PathVariable Long loanId,
            @RequestBody LoanApprovalRequest request
    ) {
        return loanService.approveLoan(loanId, request);
    }

    // Reject loan
    @PutMapping("/{loanId}/reject")
    public LoanResponse reject(@PathVariable Long loanId) {
        return loanService.rejectLoan(loanId);
    }

    // Pay installment
    @PutMapping("/{id}/pay")
    public LoanResponse pay(@PathVariable Long id){

        return loanService.payLoan(id);

    }

    // Get loans by user
    @GetMapping("/user/{userId}")
    public List<LoanResponse> getByUser(@PathVariable Long userId) {
        return loanService.getCustomerLoans(userId);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        loanService.deleteLoan(id);
    }
}