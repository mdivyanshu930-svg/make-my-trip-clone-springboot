package com.makemytrip.makemytrip.Model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Getter
@Setter
@Document(collection = "hotel")
public class Hotel {
    @Id
    private String id;
    private String hotelName;
    private String location;
    private Double pricePerNight;
    private Long availableRooms;
    private String amenities;
}
