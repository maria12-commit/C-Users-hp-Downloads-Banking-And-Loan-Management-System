package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.TransactionRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.TransferRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.TransactionResponse;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.TransactionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/deposit")
    public TransactionResponse deposit(
            @Valid @RequestBody TransactionRequest request) {

        return transactionService.deposit(request);
    }

    @PostMapping("/withdraw")
    public TransactionResponse withdraw(
            @Valid @RequestBody TransactionRequest request) {

        return transactionService.withdraw(request);
    }

    @PostMapping("/transfer")
    public TransactionResponse transfer(
            @Valid @RequestBody TransferRequest request) {

        return transactionService.transfer(request);
    }

    @GetMapping
    public List<TransactionResponse> getAll() {

        return transactionService.getAllTransactions();
    }

    @GetMapping("/account/{accountId}")
    public List<TransactionResponse> getAccountTransactions(
            @PathVariable Long accountId) {

        System.out.println("Fetching for ID: " + accountId);

        return transactionService.getAccountTransactions(accountId);
    }

    @GetMapping("/user/{userId}")
    public List<TransactionResponse> getByUser(@PathVariable Long userId) {

        return transactionService.getTransactionsByUserId(userId);
    }
}