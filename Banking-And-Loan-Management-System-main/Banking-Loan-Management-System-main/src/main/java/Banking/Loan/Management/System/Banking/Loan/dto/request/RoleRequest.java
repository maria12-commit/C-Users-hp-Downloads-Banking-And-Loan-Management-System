package Banking.Loan.Management.System.Banking.Loan.dto.request;

import Banking.Loan.Management.System.Banking.Loan.enums.RoleType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class RoleRequest {

    @NotNull(message = "Role name is required")
    private RoleType roleName;

    private String description;
}
