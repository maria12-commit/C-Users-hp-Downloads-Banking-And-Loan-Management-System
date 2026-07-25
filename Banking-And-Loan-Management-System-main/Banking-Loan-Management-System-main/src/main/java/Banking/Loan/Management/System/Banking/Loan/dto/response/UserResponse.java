package Banking.Loan.Management.System.Banking.Loan.dto.response;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class UserResponse {

    private Long userId;

    private String fullName;

    private String email;

    private String phone;

    private String role;

    private LocalDateTime createdAt;
}
