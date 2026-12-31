package com.makemytrip.makemytrip.Controller;

import com.makemytrip.makemytrip.Model.Flight;
import com.makemytrip.makemytrip.Model.Hotel;
import com.makemytrip.makemytrip.Model.User;
import com.makemytrip.makemytrip.Repository.FlightRepository;
import com.makemytrip.makemytrip.Repository.HotelRepository;
import com.makemytrip.makemytrip.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AdminController {
    private final UserRepository userRepository;
    private final FlightRepository flightRepository;
    private final HotelRepository hotelRepository;
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUser(){
        List<User>users=userRepository.findAll();
        return ResponseEntity.ok(users);
    }
    @PostMapping("/flight")
    public ResponseEntity<Flight> addflight(@RequestBody Flight flight){
        return ResponseEntity.status(HttpStatus.CREATED).body(flightRepository.save(flight));
    }
    @PostMapping("/hotel")
    public ResponseEntity<Hotel>addhotel(@RequestBody Hotel hotel){
        return ResponseEntity.status(HttpStatus.CREATED).body(hotelRepository.save(hotel));
    }
    @PutMapping("/flight/{id}")
    public ResponseEntity<Flight> editflight(@PathVariable String id,@RequestBody Flight updateflight){
        Optional<Flight> flightoptional=flightRepository.findById(id);
        if(flightoptional.isPresent()){
            Flight flight=flightoptional.get();
            flight.setFlightName(updateflight.getFlightName());
            flight.setFrom(updateflight.getFrom());
            flight.setTo(updateflight.getTo());
            flight.setArrivalTime(updateflight.getArrivalTime());
            flight.setDepartureTime(updateflight.getDepartureTime());
            flight.setPrice(updateflight.getPrice());
            flight.setAvailableSeats(updateflight.getAvailableSeats());
            flightRepository.save(flight);
            return ResponseEntity.ok(flight);
        }
        return ResponseEntity.notFound().build();
    }
    @PutMapping("/hotel/{id}")
    public ResponseEntity<Hotel> edithotel(@PathVariable String id,@RequestBody Hotel updatehotel){
        Optional<Hotel> hoteloptional=hotelRepository.findById(id);
        if(hoteloptional.isPresent()){
            Hotel hotel=hoteloptional.get();
            hotel.setHotelName(updatehotel.getHotelName());
            hotel.setAmenities(updatehotel.getAmenities());
            hotel.setLocation(updatehotel.getLocation());
            hotel.setAvailableRooms(updatehotel.getAvailableRooms());
            hotel.setPricePerNight(updatehotel.getPricePerNight());
            hotelRepository.save(hotel);
            return ResponseEntity.ok(hotel);
        }
        return ResponseEntity.notFound().build();
    }
}
