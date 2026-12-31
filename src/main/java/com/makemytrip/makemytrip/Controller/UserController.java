package com.makemytrip.makemytrip.Controller;

import com.makemytrip.makemytrip.Model.User;
import com.makemytrip.makemytrip.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.webmvc.autoconfigure.WebMvcProperties;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {
    private final UserService userService;
    @PostMapping("/login")
    public User login(@RequestParam String email,@RequestParam String password){
        return userService.login(email,password);

    }
    @PostMapping("/signup")
    public ResponseEntity<User> signup(@RequestBody User user)
    {
        return ResponseEntity.ok(userService.signup(user));
    }
    @GetMapping("/email")
    public ResponseEntity<User> getUserbyEmail(@RequestParam String email) {
        User user = userService.getUserByEmail(email);

        if (user != null) {
            return ResponseEntity.ok(user);
        }

        return ResponseEntity.notFound().build();
    }
    @PutMapping("/edit")
    public User editprofile(@RequestParam String id,@RequestBody User updatedUser){
        return userService.editprofile(id,updatedUser);

    }
}
