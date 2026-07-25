package Banking.Loan.Management.System.Banking.Loan.dto.response;

import Banking.Loan.Management.System.Banking.Loan.enums.RoleType;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class RoleResponse {

    private Long roleId;
    private RoleType roleName;
    private String description;
    private LocalDateTime createdAt;
}
