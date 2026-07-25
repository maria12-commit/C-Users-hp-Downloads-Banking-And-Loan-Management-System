package Banking.Loan.Management.System.Banking.Loan.service.interfaces;

import Banking.Loan.Management.System.Banking.Loan.dto.response.RepaymentScheduleResponse;

import java.util.List;

public interface RepaymentScheduleService {

    List<RepaymentScheduleResponse> generateSchedule(Long loanId, int months);

    List<RepaymentScheduleResponse> getByLoan(Long loanId);

    RepaymentScheduleResponse markAsPaid(Long scheduleId);
}
