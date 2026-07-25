package Banking.Loan.Management.System.Banking.Loan.service.interfaces;

import Banking.Loan.Management.System.Banking.Loan.dto.request.TransactionRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.TransferRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.TransactionResponse;

import java.util.List;

public interface TransactionService {

    TransactionResponse deposit(TransactionRequest request);

    TransactionResponse withdraw(TransactionRequest request);

    TransactionResponse transfer(TransferRequest request);

    List<TransactionResponse> getAccountTransactions(Long accountId);

    List<TransactionResponse> getAllTransactions();


    List<TransactionResponse> getTransactionsByUserId(Long userId);

}
