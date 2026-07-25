package Banking.Loan.Management.System.Banking.Loan.service.interfaces;

import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanApprovalRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanPaymentRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.LoanRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.LoanResponse;

import java.util.List;

public interface LoanService {

    LoanResponse applyLoan(LoanRequest request);

    LoanResponse approveLoan(Long loanId,
                             LoanApprovalRequest request);

    LoanResponse rejectLoan(Long loanId);

    LoanResponse payInstallment(
            LoanPaymentRequest request);

    List<LoanResponse> getAllLoans();

    List<LoanResponse> getCustomerLoans(Long userId);

    LoanResponse payLoan(Long id);

    void deleteLoan(Long id);

}
