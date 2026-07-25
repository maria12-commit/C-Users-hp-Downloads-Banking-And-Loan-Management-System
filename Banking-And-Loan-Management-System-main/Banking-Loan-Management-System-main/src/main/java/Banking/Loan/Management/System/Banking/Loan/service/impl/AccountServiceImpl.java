package Banking.Loan.Management.System.Banking.Loan.service.impl;

import Banking.Loan.Management.System.Banking.Loan.dto.request.AccountRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.AccountResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.Account;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import Banking.Loan.Management.System.Banking.Loan.enums.AccountStatus;
import Banking.Loan.Management.System.Banking.Loan.exception.InsufficientBalanceException;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.AccountRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.UserRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.AccountService;
import Banking.Loan.Management.System.Banking.Loan.util.AccountNumberGenerator;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AccountServiceImpl implements AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;
    private final AccountNumberGenerator generator;
    private final ModelMapper modelMapper;

    public AccountServiceImpl(AccountRepository accountRepository,
                              UserRepository userRepository,
                              AccountNumberGenerator generator,
                              ModelMapper modelMapper) {

        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
        this.generator = generator;
        this.modelMapper = modelMapper;
    }

    @Override
    public AccountResponse createAccount(AccountRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Account account = new Account();

        account.setAccountNumber(generator.generate());

        account.setBalance(request.getInitialBalance());

        account.setStatus(AccountStatus.ACTIVE);

        account.setUser(user);

        Account saved = accountRepository.save(account);

        return map(saved);

    }

    @Override
    public AccountResponse getAccount(Long id) {

        return map(findAccount(id));

    }

    @Override
    public List<AccountResponse> getAllAccounts() {

        return accountRepository.findAll()
                .stream()
                .map(this::map)
                .collect(Collectors.toList());

    }

    @Override
    public List<AccountResponse> getAccountsByUser(Long userId) {

        return accountRepository.findByUserUserId(userId)
                .stream()
                .map(this::map)
                .collect(Collectors.toList());

    }

    @Override
    public AccountResponse deposit(Long accountId, BigDecimal amount) {

        Account account = findAccount(accountId);

        account.setBalance(account.getBalance().add(amount));

        accountRepository.save(account);

        return map(account);

    }

    @Override
    public AccountResponse withdraw(Long accountId, BigDecimal amount) {

        Account account = findAccount(accountId);

        if(account.getBalance().compareTo(amount) < 0){

            throw new InsufficientBalanceException("Insufficient Balance");

        }

        account.setBalance(account.getBalance().subtract(amount));

        accountRepository.save(account);

        return map(account);

    }

    @Override
    public AccountResponse closeAccount(Long accountId) {

        Account account = findAccount(accountId);

        account.setStatus(AccountStatus.CLOSED);

        accountRepository.save(account);

        return map(account);

    }

    private Account findAccount(Long id){

        return accountRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));

    }

    private AccountResponse map(Account account){

        AccountResponse response =
                modelMapper.map(account,AccountResponse.class);

        if (account.getUser() != null) {
            response.setUserId(account.getUser().getUserId());
            response.setAccountHolder(account.getUser().getFullName());
        }
        if (account.getStatus() != null) {
            response.setStatus(account.getStatus().name());
        }

        return response;

    }

    @Override
    public AccountResponse activateAccount(Long id) {

        Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (account.getStatus() == AccountStatus.BLOCKED) {
            throw new RuntimeException("Blocked accounts cannot be reactivated");
        }

        if (account.getStatus() != AccountStatus.CLOSED) {
            throw new RuntimeException("Only closed accounts can be activated");
        }

        account.setStatus(AccountStatus.ACTIVE);
        accountRepository.save(account);

        return map(account);
    }

}