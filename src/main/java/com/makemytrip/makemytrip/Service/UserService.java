package com.makemytrip.makemytrip.Service;

import com.makemytrip.makemytrip.Model.User;
import com.makemytrip.makemytrip.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    public User login(String email,String password){
        User user=userRepository.findByEmail(email);
        if(user!=null && passwordEncoder.matches(password,user.getPassword())){
            System.out.println("USER ID: " + user.getId());
            return user;
        }

        return null;
    }
    public User signup(User user){
        if(userRepository.findByEmail(user.getEmail())!=null){
            throw new IllegalArgumentException("User already signedup");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        if(user.getRole()==null){
            user.setRole("USER");
        }
        return userRepository.save(user);
    }

    public User getUserByEmail(String email) {
        User user=userRepository.findByEmail(email);
        if(user!=null){
            return user;
        }
        return null;
    }
    public User editprofile(String id,User updateuser){
        User user=userRepository.findById(id).orElse(null);
        if(user != null){
             user=User.builder().firstName(updateuser.getFirstName())
                     .lastName(updateuser.getLastName())
                     .email(updateuser.getEmail()).password(updateuser.getPassword())
                     .role(updateuser.getRole()).phoneNumber(updateuser.getPhoneNumber()).build();
        }
        return null;

    }
}
