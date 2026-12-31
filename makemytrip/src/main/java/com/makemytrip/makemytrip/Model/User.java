package com.makemytrip.makemytrip.Model;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id;
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String role;
    private String phoneNumber;
    private List<Booking> bookings= new ArrayList<>();

@Getter
@Setter
@Builder
    public static class Booking{
        private String type;
        private String bookingId;
        private String date;
        private Long quantity;
        private Double totalPrice;

    }
}
