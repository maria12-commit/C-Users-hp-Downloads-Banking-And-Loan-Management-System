package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.response.RepaymentScheduleResponse;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.RepaymentScheduleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/repayments")
public class RepaymentScheduleController {

    private final RepaymentScheduleService service;

    public RepaymentScheduleController(RepaymentScheduleService service) {
        this.service = service;
    }

    @PostMapping("/generate/{loanId}")
    public List<RepaymentScheduleResponse> generate(
            @PathVariable Long loanId,
            @RequestParam int months) {

        return service.generateSchedule(loanId, months);
    }

    @GetMapping("/loan/{loanId}")
    public List<RepaymentScheduleResponse> getByLoan(@PathVariable Long loanId) {
        return service.getByLoan(loanId);
    }

    @PutMapping("/pay/{id}")
    public RepaymentScheduleResponse pay(@PathVariable Long id) {
        return service.markAsPaid(id);
    }
}
