package Banking.Loan.Management.System.Banking.Loan.service.impl;

import Banking.Loan.Management.System.Banking.Loan.dto.request.RoleRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.RoleResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.Role;
import Banking.Loan.Management.System.Banking.Loan.exception.DuplicateResourceException;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.RoleRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.RoleService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RoleServiceImpl implements RoleService {

    private final RoleRepository roleRepository;
    private final ModelMapper modelMapper;

    public RoleServiceImpl(RoleRepository roleRepository,
                           ModelMapper modelMapper) {

        this.roleRepository = roleRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public RoleResponse createRole(RoleRequest request) {

        if (roleRepository.existsByRoleName(request.getRoleName())) {
            throw new DuplicateResourceException("Role already exists.");
        }

        Role role = modelMapper.map(request, Role.class);

        Role savedRole = roleRepository.save(role);

        return modelMapper.map(savedRole, RoleResponse.class);
    }

    @Override
    public RoleResponse getRoleById(Long id) {

        Role role = roleRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Role not found."));

        return modelMapper.map(role, RoleResponse.class);
    }

    @Override
    public List<RoleResponse> getAllRoles() {

        return roleRepository.findAll()
                .stream()
                .map(role -> modelMapper.map(role, RoleResponse.class))
                .collect(Collectors.toList());
    }

    @Override
    public RoleResponse updateRole(Long id, RoleRequest request) {

        Role role = roleRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Role not found."));

        role.setRoleName(request.getRoleName());
        role.setDescription(request.getDescription());

        Role updatedRole = roleRepository.save(role);

        return modelMapper.map(updatedRole, RoleResponse.class);
    }

    @Override
    public void deleteRole(Long id) {

        Role role = roleRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Role not found."));

        roleRepository.delete(role);
    }

}
