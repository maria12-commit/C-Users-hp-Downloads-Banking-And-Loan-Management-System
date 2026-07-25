package Banking.Loan.Management.System.Banking.Loan.repository;
import Banking.Loan.Management.System.Banking.Loan.entity.Role;
import Banking.Loan.Management.System.Banking.Loan.enums.RoleType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByRoleName(RoleType roleName);

    boolean existsByRoleName(RoleType roleName);

}
