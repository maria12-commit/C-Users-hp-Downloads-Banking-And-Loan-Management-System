package Banking.Loan.Management.System.Banking.Loan.service.interfaces;


import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateProfileRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UpdateUserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.request.UserRequest;
import Banking.Loan.Management.System.Banking.Loan.dto.response.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse createUser(UserRequest request);

    UserResponse getUserById(Long id);

    List<UserResponse> getAllUsers();

    UserResponse updateUser(Long id, UpdateUserRequest request);

    void deleteUser(Long id);
    UserResponse updateProfile(Long id, UpdateProfileRequest request);
}