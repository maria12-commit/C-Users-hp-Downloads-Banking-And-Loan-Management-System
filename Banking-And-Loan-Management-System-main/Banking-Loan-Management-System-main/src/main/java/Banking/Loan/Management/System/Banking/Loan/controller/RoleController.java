package Banking.Loan.Management.System.Banking.Loan.controller;

import Banking.Loan.Management.System.Banking.Loan.dto.request.RoleRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.RoleResponse;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.RoleService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

    private final RoleService roleService;

    public RoleController(RoleService roleService) {

        this.roleService = roleService;
    }

    @PostMapping
    public RoleResponse createRole(@Valid @RequestBody RoleRequest request) {

        return roleService.createRole(request);
    }

    @GetMapping("/{id}")
    public RoleResponse getRole(@PathVariable Long id) {

        return roleService.getRoleById(id);
    }

    @GetMapping
    public List<RoleResponse> getAllRoles() {

        return roleService.getAllRoles();
    }

    @PutMapping("/{id}")
    public RoleResponse updateRole(@PathVariable Long id,
                                   @Valid @RequestBody RoleRequest request) {

        return roleService.updateRole(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteRole(@PathVariable Long id) {

        roleService.deleteRole(id);
    }

}
