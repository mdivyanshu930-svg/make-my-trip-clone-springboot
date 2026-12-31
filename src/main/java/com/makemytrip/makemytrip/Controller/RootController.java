package com.makemytrip.makemytrip.Controller;

import com.makemytrip.makemytrip.Model.Flight;
import com.makemytrip.makemytrip.Model.Hotel;
import com.makemytrip.makemytrip.Repository.FlightRepository;
import com.makemytrip.makemytrip.Repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
@RequiredArgsConstructor
@RestController
@CrossOrigin(origins = "*")
public class RootController {
    private final HotelRepository hotelRepository;
    private final FlightRepository flightRepository;
    @GetMapping("/")
    public String home(){
        return "Its running on port 8080";
    }
    @GetMapping("/hotel")
    public ResponseEntity<List<Hotel>> getallHotel(){
        List<Hotel> hotels= hotelRepository.findAll();
        return ResponseEntity.ok(hotels);
    }
    @GetMapping("/flight")
    public ResponseEntity<List<Flight>> getallFlight(){
        List<Flight> flights=flightRepository.findAll();
        return ResponseEntity.ok(flights);
    }

}
