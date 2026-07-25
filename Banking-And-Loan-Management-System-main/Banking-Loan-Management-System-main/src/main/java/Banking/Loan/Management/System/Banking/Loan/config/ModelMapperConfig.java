package Banking.Loan.Management.System.Banking.Loan.config;

import Banking.Loan.Management.System.Banking.Loan.dto.response.UserResponse;
import Banking.Loan.Management.System.Banking.Loan.entity.User;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ModelMapperConfig {

    @Bean
    public ModelMapper modelMapper() {

        ModelMapper modelMapper = new ModelMapper();

        modelMapper.getConfiguration()
                .setMatchingStrategy(MatchingStrategies.STRICT);

        // Tell ModelMapper to skip 'role' when mapping User -> UserResponse,
        // since we set it manually (role.getRoleName().name()) in the service layer.
        modelMapper.typeMap(User.class, UserResponse.class)
                .addMappings(mapper -> mapper.skip(UserResponse::setRole));

        return modelMapper;
    }
}