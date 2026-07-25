package Banking.Loan.Management.System.Banking.Loan.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private Map<String, Object> wrap(String message) {
        Map<String, Object> body = new HashMap<>();
        body.put("message", message);
        body.put("errors", new HashMap<>());
        return body;
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(ResourceNotFoundException ex) {
        return new ResponseEntity<>(wrap(ex.getMessage()), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(InsufficientBalanceException.class)
    public ResponseEntity<Map<String, Object>> handleBalance(InsufficientBalanceException ex) {
        return new ResponseEntity<>(wrap(ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<Map<String, Object>> handleDuplicate(DuplicateResourceException ex) {
        return new ResponseEntity<>(wrap(ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, Object>> handleDataIntegrity(DataIntegrityViolationException ex) {
        String raw = ex.getMessage() != null ? ex.getMessage().toLowerCase() : "";
        String friendly;

        if (raw.contains("duplicate") || raw.contains("unique")) {
            if (raw.contains("loan_number")) {
                friendly = "Loan number already in use. Please try again — the system will generate a new unique number.";
            } else if (raw.contains("account_number")) {
                friendly = "Account number already in use. Please try again.";
            } else if (raw.contains("email")) {
                friendly = "This email is already registered. Please use a different email or login instead.";
            } else {
                friendly = "A record with these details already exists. Please review your input and try again.";
            }
        } else if (raw.contains("foreign key") || raw.contains("constraint")) {
            friendly = "Cannot complete this action because this record is referenced by other data.";
        } else if (raw.contains("not-null") || raw.contains("null")) {
            friendly = "Required information is missing. Please fill all mandatory fields and try again.";
        } else {
            friendly = "Could not save your changes due to a data validation issue. Please try again.";
        }

        return new ResponseEntity<>(wrap(friendly), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> handleArgument(MethodArgumentNotValidException e) {

        Map<String, String> fieldErrors = new HashMap<>();
        e.getBindingResult().getFieldErrors().forEach(error -> {
            fieldErrors.put(error.getField(), error.getDefaultMessage());
        });

        String joined = fieldErrors.values().stream().collect(Collectors.joining("; "));

        Map<String, Object> body = new HashMap<>();
        body.put("message", joined.isEmpty() ? "Validation failed" : joined);
        body.put("errors", fieldErrors);
        return body;
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, Object>> handleRuntime(RuntimeException ex) {
        ex.printStackTrace();
        return new ResponseEntity<>(wrap(ex.getMessage() != null ? ex.getMessage() : "Unexpected server error"), HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneric(Exception ex) {
        ex.printStackTrace();
        return new ResponseEntity<>(wrap(ex.getMessage() != null ? ex.getMessage() : "Server error"), HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
