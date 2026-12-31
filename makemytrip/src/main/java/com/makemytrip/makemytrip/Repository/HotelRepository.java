package com.makemytrip.makemytrip.Repository;

import com.makemytrip.makemytrip.Model.Hotel;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HotelRepository extends MongoRepository<Hotel,String> {
}
