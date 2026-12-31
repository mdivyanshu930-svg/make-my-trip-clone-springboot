package com.makemytrip.makemytrip.Controller;

import com.makemytrip.makemytrip.Model.User;
import com.makemytrip.makemytrip.Service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
@RequiredArgsConstructor
@RestController
@RequestMapping("/booking")
public class BookingController {
    private final BookingService bookingService;
    @PostMapping("/flight")
    public User.Booking bookflight(@RequestParam String userId, @RequestParam String flightId,@RequestParam Long seats,@RequestParam Double price) {
        return bookingService.bookFlight(userId, flightId, seats, price);
    }
    @PostMapping("/hotel")
    public User.Booking bookhotel(@RequestParam String userId, @RequestParam String hotelId,@RequestParam Long rooms,@RequestParam Double price) {
        return bookingService.bookHotel(userId, hotelId, rooms, price);
    }

}
