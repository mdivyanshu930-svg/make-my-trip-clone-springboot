package com.makemytrip.makemytrip.Service;

import com.makemytrip.makemytrip.Model.Flight;
import com.makemytrip.makemytrip.Model.Hotel;
import com.makemytrip.makemytrip.Model.User;
import com.makemytrip.makemytrip.Model.User.Booking;
import com.makemytrip.makemytrip.Repository.FlightRepository;
import com.makemytrip.makemytrip.Repository.HotelRepository;
import com.makemytrip.makemytrip.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Optional;


@Service
@RequiredArgsConstructor
public class BookingService {
    private final UserRepository userRepository;
    private final FlightRepository flightRepository;
    private final HotelRepository hotelRepository;
    public Booking bookFlight(String userId,String flightId,Long seats,Double price){
        Optional<User> userOptional=userRepository.findById(userId);
        Optional<Flight> flightOptional=flightRepository.findById(flightId);
        System.out.println("User ID: " + userId);
        System.out.println("User Found: " + userOptional.isPresent());

        System.out.println("Flight ID: " + flightId);
        System.out.println("Flight Found: " + flightOptional.isPresent());
        if(userOptional.isPresent() && flightOptional.isPresent()){
            User user=userOptional.get();
            Flight flight=flightOptional.get();

            if(flight.getAvailableSeats()>=seats){
                flight.setAvailableSeats(flight.getAvailableSeats()-seats);
                flightRepository.save(flight);
                Booking booking=Booking.builder().bookingId(flightId)
                        .type("Flight").date(LocalDate.now().toString())
                        .quantity(seats).totalPrice(price).build();
                if (user.getBookings() == null) {
                    user.setBookings(new ArrayList<>());
                }
                user.getBookings().add(booking);
                userRepository.save(user);
                return booking;
            }
            else{
                throw new RuntimeException("Not Enough Seats Available");
            }



        }
        throw new RuntimeException("User or Flight not found");
    }
    public Booking bookHotel(String userId,String hotelId,Long rooms,Double price){
        Optional<User> userOptional=userRepository.findById(userId);
        Optional<Hotel> hotelOptional=hotelRepository.findById(hotelId);
        if(userOptional.isPresent() && hotelOptional.isPresent()){
            User user=userOptional.get();
            Hotel hotel =hotelOptional.get();
            if(hotel.getAvailableRooms()>=rooms){
                hotel.setAvailableRooms(hotel.getAvailableRooms()-rooms);
                hotelRepository.save(hotel);
                Booking booking=Booking.builder().bookingId(hotelId)
                        .type("Hotel").date(LocalDate.now().toString())
                        .quantity(rooms).totalPrice(price).build();
                user.getBookings().add(booking);
                System.out.println("USER ID: " + userId);
                System.out.println("HOTEL ID: " + hotelId);
                System.out.println("ROOMS: " + rooms);
                System.out.println("PRICE: " + price);
                System.out.println("BOOKINGS: " + user.getBookings());
                userRepository.save(user);
                return booking;
            }
            else{
                throw new RuntimeException("Not Enough Rooms Available");
            }



        }
        throw new RuntimeException("User or Rooms not found");
    }
}

