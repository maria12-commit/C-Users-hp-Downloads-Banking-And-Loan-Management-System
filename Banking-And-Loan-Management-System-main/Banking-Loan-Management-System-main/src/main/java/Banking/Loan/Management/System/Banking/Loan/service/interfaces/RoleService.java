package Banking.Loan.Management.System.Banking.Loan.service.interfaces;

import Banking.Loan.Management.System.Banking.Loan.dto.request.RoleRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.RoleResponse;

import java.util.List;

public interface RoleService {

    RoleResponse createRole(RoleRequest request);

    RoleResponse getRoleById(Long id);

    List<RoleResponse> getAllRoles();

    RoleResponse updateRole(Long id, RoleRequest request);

    void deleteRole(Long id);

}
