package Banking.Loan.Management.System.Banking.Loan.entity;

import Banking.Loan.Management.System.Banking.Loan.enums.RoleType;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "roles")
@Data
@NoArgsConstructor
public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long roleId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true)
    private RoleType roleName;

    @Column(length = 255)
    private String description;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "role")
    private List<User> users;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}