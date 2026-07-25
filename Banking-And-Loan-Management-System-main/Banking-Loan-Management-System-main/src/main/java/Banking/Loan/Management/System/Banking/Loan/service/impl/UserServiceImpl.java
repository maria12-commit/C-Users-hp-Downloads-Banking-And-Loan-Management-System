package Banking.Loan.Management.System.Banking.Loan.service.impl;


import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateProfileRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateUserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.UserResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.Role;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import Banking.Loan.Management.System.Banking.Loan.exception.DuplicateResourceException;
import Banking.Loan.Management.System.Banking.Loan.exception.ResourceNotFoundException;
import Banking.Loan.Management.System.Banking.Loan.repository.RoleRepository;
import Banking.Loan.Management.System.Banking.Loan.repository.UserRepository;
import Banking.Loan.Management.System.Banking.Loan.service.interfaces.UserService;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final ModelMapper modelMapper;

    public UserServiceImpl(UserRepository userRepository,
                           RoleRepository roleRepository,
                           PasswordEncoder passwordEncoder,
                           ModelMapper modelMapper) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.modelMapper = modelMapper;
    }

    @Override
    public UserResponse createUser(UserRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Role not found."));

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setRole(role);

        User saved = userRepository.save(user);

        UserResponse response = modelMapper.map(saved, UserResponse.class);
        response.setRole(saved.getRole().getRoleName().name());

        return response;
    }

    @Override
    public UserResponse getUserById(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        UserResponse response = modelMapper.map(user, UserResponse.class);
        response.setRole(user.getRole().getRoleName().name());

        return response;
    }

    @Override
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(user -> {
                    UserResponse response =
                            modelMapper.map(user, UserResponse.class);

                    response.setRole(user.getRole().getRoleName().name());

                    return response;
                })
                .collect(Collectors.toList());

    }

    @Override
    public UserResponse updateUser(Long id, UpdateUserRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        if (!request.getEmail().equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Role not found."));

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        user.setRole(role);

        User updated = userRepository.save(user);

        UserResponse response = modelMapper.map(updated, UserResponse.class);
        response.setRole(updated.getRole().getRoleName().name());

        return response;
    }

    @Override
    public void deleteUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        userRepository.delete(user);

    }


    @Override
    public UserResponse updateProfile(Long id, UpdateProfileRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));


        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());


        User updatedUser = userRepository.save(user);


        UserResponse response = modelMapper.map(updatedUser, UserResponse.class);
        if (updatedUser.getRole() != null) {
            response.setRole(updatedUser.getRole().getRoleName().name());
        }
        return response;
    }


}
