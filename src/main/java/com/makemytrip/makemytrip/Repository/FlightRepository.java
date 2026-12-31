package com.makemytrip.makemytrip.Repository;

import com.makemytrip.makemytrip.Model.Flight;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FlightRepository extends MongoRepository<Flight,String> {
}
