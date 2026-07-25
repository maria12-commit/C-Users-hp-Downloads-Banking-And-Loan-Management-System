package Banking.Loan.Management.System.Banking.Loan.service.impl;

import Banking.Loan.Management.System.Banking.Loan.dto.request.TransactionRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.TransferRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.TransactionResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.Account;
import Banking.Loan.Management.System.Banking.Loan.entity.Transaction;
import Banking.Loan.Management.System.Banking.Loan.enums.TransactionType;
import Banking.Loan.Management.System.Banking.Loan.exception.InsufficientBalanceException;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.AccountRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.TransactionRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.TransactionService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TransactionServiceImpl implements TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;
    private final ModelMapper modelMapper;

    public TransactionServiceImpl(TransactionRepository transactionRepository,
                                  AccountRepository accountRepository,
                                  ModelMapper modelMapper) {

        this.transactionRepository = transactionRepository;
        this.accountRepository = accountRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public TransactionResponse deposit(TransactionRequest request) {

        Account account = accountRepository.findById(request.getAccountId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));

        account.setBalance(account.getBalance().add(request.getAmount()));

        accountRepository.save(account);

        Transaction transaction = new Transaction();

        transaction.setTransactionType(TransactionType.DEPOSIT);
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription());
        transaction.setAccount(account);

        transactionRepository.save(transaction);

        return map(transaction);

    }

    @Override
    public TransactionResponse withdraw(TransactionRequest request) {

        Account account = accountRepository.findById(request.getAccountId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));

        if(account.getBalance().compareTo(request.getAmount()) < 0){

            throw new InsufficientBalanceException("Insufficient Balance");

        }

        account.setBalance(account.getBalance().subtract(request.getAmount()));

        accountRepository.save(account);

        Transaction transaction = new Transaction();

        transaction.setTransactionType(TransactionType.WITHDRAW);
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription());
        transaction.setAccount(account);

        transactionRepository.save(transaction);

        return map(transaction);

    }

    @Override
    public TransactionResponse transfer(TransferRequest request) {

        Account sender = accountRepository.findByAccountNumber(request.getFromAccount())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Sender account not found"));

        Account receiver = accountRepository.findByAccountNumber(request.getToAccount())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Receiver account not found"));

        if(sender.getBalance().compareTo(request.getAmount()) < 0){

            throw new InsufficientBalanceException("Insufficient Balance");

        }

        sender.setBalance(sender.getBalance().subtract(request.getAmount()));

        receiver.setBalance(receiver.getBalance().add(request.getAmount()));

        accountRepository.save(sender);
        accountRepository.save(receiver);

        Transaction senderTransaction = new Transaction();

        senderTransaction.setTransactionType(TransactionType.TRANSFER_OUT);
        senderTransaction.setAmount(request.getAmount());
        senderTransaction.setDescription(request.getDescription());
        senderTransaction.setAccount(sender);
        senderTransaction.setDestinationAccount(receiver.getAccountNumber());

        Transaction receiverTransaction = new Transaction();

        receiverTransaction.setTransactionType(TransactionType.TRANSFER_IN);
        receiverTransaction.setAmount(request.getAmount());
        receiverTransaction.setDescription("Received from " + sender.getAccountNumber());
        receiverTransaction.setAccount(receiver);
        receiverTransaction.setDestinationAccount(sender.getAccountNumber());

        transactionRepository.save(senderTransaction);

        transactionRepository.save(receiverTransaction);


        return map(senderTransaction);

    }

    @Override
    public List<TransactionResponse> getAccountTransactions(Long accountId) {

        return transactionRepository.findByAccountAccountId(accountId)
                .stream()
                .map(this::map)
                .collect(Collectors.toList());

    }

    @Override
    public List<TransactionResponse> getAllTransactions() {

        return transactionRepository.findAll()
                .stream()
                .map(this::map)
                .collect(Collectors.toList());

    }


    @Override
    public List<TransactionResponse> getTransactionsByUserId(Long userId) {
        // 1. Get all accounts for this user using the method from your AccountRepository
        List<Account> userAccounts = accountRepository.findByUserUserId(userId);

        // 2. Extract the IDs from those accounts
        List<Long> accountIds = userAccounts.stream()
                .map(Account::getAccountId)
                .collect(Collectors.toList());

        // 3. If the user has no accounts, return an empty list
        if (accountIds.isEmpty()) {
            return List.of();
        }

        // 4. Fetch all transactions for those account IDs and map them
        return transactionRepository.findByAccountAccountIdIn(accountIds)
                .stream()
                .map(this::map)
                .collect(Collectors.toList());
    }
    private TransactionResponse map(Transaction transaction){

        TransactionResponse response =
                modelMapper.map(transaction,TransactionResponse.class);

        response.setTransactionType(transaction.getTransactionType().name());

        response.setAccountNumber(
                transaction.getAccount().getAccountNumber());

        response.setDestinationAccount(
                transaction.getDestinationAccount());

        return response;

    }


}
