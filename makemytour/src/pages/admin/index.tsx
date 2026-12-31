
"use client";

import React, { useEffect, useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { editflight, getuserbyemail } from "@/src/api";
import {
    addflight,
    addhotel,
    edithotel,
    getflight,
    gethotel
} from "@/src/api/index";

// ================= FLIGHTS DATA =================

const Flights = [
    {
        _id: "1",
        flightName: "AirOne 101",
        from: "New York",
        to: "London",
        departureTime: "2023-07-01T08:00",
        arrivalTime: "2023-07-01T20:00",
        price: 500,
        availableSeats: 150,
    },
    {
        _id: "2",
        flightName: "SkyHigh 202",
        from: "Paris",
        to: "Tokyo",
        departureTime: "2023-07-02T10:00",
        arrivalTime: "2023-07-03T06:00",
        price: 800,
        availableSeats: 200,
    },
    {
        _id: "3",
        flightName: "EagleWings 303",
        from: "Los Angeles",
        to: "Sydney",
        departureTime: "2023-07-03T22:00",
        arrivalTime: "2023-07-05T06:00",
        price: 1200,
        availableSeats: 180,
    },
];

// ================= HOTELS DATA =================

const Hotels = [
    {
        _id: "1",
        hotelName: "Luxury Palace",
        location: "Paris, France",
        pricePerNight: 300,
        availableRooms: 50,
        amenities: "Wi-Fi, Pool, Spa, Restaurant",
    },
    {
        _id: "2",
        hotelName: "Seaside Resort",
        location: "Bali, Indonesia",
        pricePerNight: 200,
        availableRooms: 100,
        amenities: "Beach Access, Wi-Fi, Restaurant, Water Sports",
    },
    {
        _id: "3",
        hotelName: "Mountain Lodge",
        location: "Aspen, Colorado",
        pricePerNight: 250,
        availableRooms: 30,
        amenities: "Ski-in/Ski-out, Fireplace, Hot Tub, Restaurant",
    },
];

// ================= USERS DATA =================

const Users = [
    {
        _id: "1",
        name: "John Doe",
        email: "girishmaharana97@gmail.com",
        role: "USER",
        phone: "1234567890",
    },
    {
        _id: "2",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        role: "USER",
        phone: "9876543210",
    },
];

// ================= ADMIN DASHBOARD =================

export default function AdminDashboard() {

    const [activeTab, setActiveTab] = useState("flights");

    const [selectedFlight, setSelectedFlight] = useState<any>(null);
    const [selectedHotel, setSelectedHotel] = useState<any>(null);

    const [searchEmail, setSearchEmail] = useState("");
    const [searchedUser, setSearchedUser] = useState<any>(null);
    const [hasSearched, setHasSearched] = useState(false);
     const [flights, setFlights] = useState<any[]>([]);
    const [hotels, setHotels] = useState<any[]>([]);
    
    

    // YAHAN 2 STATES ADD KI THI
   

    // YAHAN useEffect ADD KARNA HAI
    useEffect(() => {
        const fetchData = async () => {
            try {
                const flightData = await getflight();
                console.log("Flight API Response:", flightData);
                const hotelData = await gethotel();

                setFlights(flightData);
                setHotels(hotelData);

            } catch (error) {
                console.log("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);

    // Iske neeche tumhara existing searchEmail wala code rahega
    // Search User
   const handleSearch = async () => {
    try {
        const user = await getuserbyemail(searchEmail.trim());

        setSearchedUser(user);
        setHasSearched(true);

    } catch (error) {
        console.log("User Search Error:", error);
        setSearchedUser(null);
        setHasSearched(true);
    }
};

    return (
        <div className="admin-dashboard">

            <h1 className="dashboard-title">
                Admin Dashboard
            </h1>

            <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="dashboard-tabs"
            >

                {/* TAB HEADERS */}

                <TabsList className="dashboard-tabs-list">

                    <TabsTrigger value="flights">
                        Flights
                    </TabsTrigger>

                    <TabsTrigger value="hotels">
                        Hotels
                    </TabsTrigger>

                    <TabsTrigger value="users">
                        Users
                    </TabsTrigger>

                </TabsList>

                {/* ================= FLIGHTS TAB ================= */}

                <TabsContent value="flights">

                    <Card className="dashboard-card">

                        <CardHeader>

                            <CardTitle className="dashboard-card-title">
                                Manage Flights
                            </CardTitle>

                            <CardDescription>
                                Add, edit or remove flights from the system
                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                                <FlightList
                                    flights={flights}
                                    onSelect={setSelectedFlight}
                                />

                                <AddEditFlight flight={selectedFlight} />

                            </div>

                        </CardContent>

                    </Card>

                </TabsContent>

                {/* ================= HOTELS TAB ================= */}

                <TabsContent value="hotels">

                    <Card className="dashboard-card">

                        <CardHeader>

                            <CardTitle className="dashboard-card-title">
                                Manage Hotels
                            </CardTitle>

                            <CardDescription>
                                Add, edit or remove hotels from the system
                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                                <HotelList
                                    hotels={hotels}
                                    onSelect={setSelectedHotel}
                                />

                                <AddEditHotel hotel={selectedHotel} />

                            </div>

                        </CardContent>

                    </Card>

                </TabsContent>

                {/* ================= USERS TAB ================= */}

                <TabsContent value="users">

                    <Card className="dashboard-card">

                        <CardHeader>

                            <CardTitle>
                                User Management
                            </CardTitle>

                            <CardDescription>
                                Search users by email
                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            <div className="flex gap-2">

                                <Input
                                    placeholder="Search users by email"
                                    value={searchEmail}
                                    onChange={(e) => {
                                        setSearchEmail(e.target.value);
                                        setHasSearched(false);
                                        setSearchedUser(null);
                                    }}
                                    className="flex-1"
                                />

                                <Button onClick={handleSearch}>
                                    Search
                                </Button>

                            </div>

                            {searchedUser && (

                                <div className="mt-4 rounded-lg border p-4">

                                    <h3 className="font-semibold mb-3">
                                        User Details
                                    </h3>
                                    <p>
                                        <strong>id:</strong>{" "}
                                        {searchedUser.id}
                                    </p>
                                    <p>
                                        <strong> Name:</strong>{" "}
                                        {`${searchedUser.firstName} ${searchedUser.lastName}`}
                                    </p>
                                     

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {searchedUser.email}
                                    </p>

                                    <p>
                                        <strong>Role:</strong>{" "}
                                        {searchedUser.role}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {searchedUser.phoneNumber}
                                    </p>

                                </div>

                            )}

                            {hasSearched && !searchedUser && (

                                <p className="mt-4 text-sm text-red-500">
                                    User not found!
                                </p>

                            )}

                        </CardContent>

                    </Card>

                </TabsContent>

            </Tabs>

        </div>
    );
}

// ================= FLIGHT LIST =================


function FlightList({ flights, onSelect }: any) {

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">
                Flight List
            </h3>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Flight Name</TableHead>
                        <TableHead>From</TableHead>
                        <TableHead>To</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Available Seats</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {flights.map((flight: any, index: number) => (
                        <TableRow key={flight._id || index}>
                            <TableCell>
                                {flight.flightName}
                            </TableCell>

                            <TableCell>
                                {flight.from}
                            </TableCell>

                            <TableCell>
                                {flight.to}
                            </TableCell>

                            <TableCell>
                                ₹{flight.price ?? "N/A"}
                            </TableCell>

                            <TableCell>
                                {flight.availableSeats ?? "N/A"}
                            </TableCell>

                            <TableCell>
                                <Button onClick={() => onSelect(flight)}>
                                    Edit
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}


// ================= ADD / EDIT FLIGHT =================

function AddEditFlight({ flight }: any) {

    const [formdata, setformdata] = useState({
        flightName: "",
        from: "",
        to: "",
        departureTime: "",
        arrivalTime: "",
        price: 0,
        availableSeats: 0,
    });

    useEffect(() => {

        if (flight) {

            setformdata({
                flightName: flight.flightName || "",
                from: flight.from || "",
                to: flight.to || "",
                departureTime: flight.departureTime || "",
                arrivalTime: flight.arrivalTime || "",
                price: flight.price || 0,
                availableSeats: flight.availableSeats || 0,
            });

        } else {

            setformdata({
                flightName: "",
                from: "",
                to: "",
                departureTime: "",
                arrivalTime: "",
                price: 0,
                availableSeats: 0,
            });

        }

    }, [flight]);

    const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value, type } = e.target;

        setformdata((prev) => ({
            ...prev,
            [name]: type === "number" ? Number(value) : value,
        }));

    };

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        console.log("Submitting flight data:", formdata);
        if(flight){
            await editflight(flight?.id,formdata.flightName,
                 formdata.from,
            formdata.to,
            formdata.departureTime,
            formdata.arrivalTime,
            formdata.price,
            formdata.availableSeats
            );
            return;
        }
        
        await addflight(
            formdata.flightName,
            formdata.from,
            formdata.to,
            formdata.departureTime,
            formdata.arrivalTime,
            formdata.price,
            formdata.availableSeats
        )
        if (!flight) {
            setformdata({
                flightName: "",
                from: "",
                to: "",
                departureTime: "",
                arrivalTime: "",
                price: 0,
                availableSeats: 0,
            });
        }
    };



    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-lg border bg-white p-6 shadow-sm"
        >

            <h3 className="text-lg font-semibold mb-4">
                {flight ? "Edit Flight" : "Add New Flight"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="space-y-2">
                    <Label htmlFor="flightName">Flight Name</Label>
                    <Input
                        id="flightName"
                        name="flightName"
                        value={formdata.flightName}
                        onChange={handlechange}
                        placeholder="Enter flight name"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="from">From</Label>
                    <Input
                        id="from"
                        name="from"
                        value={formdata.from}
                        onChange={handlechange}
                        placeholder="Enter departure city"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="to">To</Label>
                    <Input
                        id="to"
                        name="to"
                        value={formdata.to}
                        onChange={handlechange}
                        placeholder="Enter destination city"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="departureTime">
                        Departure Time
                    </Label>
                    <Input
                        id="departureTime"
                        name="departureTime"
                        type="datetime-local"
                        value={formdata.departureTime}
                        onChange={handlechange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="arrivalTime">
                        Arrival Time
                    </Label>
                    <Input
                        id="arrivalTime"
                        name="arrivalTime"
                        type="datetime-local"
                        value={formdata.arrivalTime}
                        onChange={handlechange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input
                        id="price"
                        name="price"
                        type="number"
                        min="0"
                        value={formdata.price}
                        onChange={handlechange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="availableSeats">
                        Available Seats
                    </Label>
                    <Input
                        id="availableSeats"
                        name="availableSeats"
                        type="number"
                        min="0"
                        value={formdata.availableSeats}
                        onChange={handlechange}
                        required
                    />
                </div>

            </div>

            <Button type="submit" className="w-full">
                {flight ? "Update Flight" : "Add Flight"}
            </Button>

        </form>

    );
}

// ================= HOTEL LIST =================

function HotelList({ hotels, onSelect }: any) {

    return (

        <div>

            <h3 className="text-lg font-semibold mb-2">
                Hotel List
            </h3>

            <Table>

                <TableHeader>

                    <TableRow>
                        <TableHead>Hotel Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Price Per Night</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>

                </TableHeader>

                <TableBody>

                    {hotels.map((hotel: any, index: number) => (

                        <TableRow key={hotel._id || index}>

                            <TableCell>
                                {hotel.hotelName}
                            </TableCell>

                            <TableCell>
                                {hotel.location}
                            </TableCell>

                            <TableCell>
                                ₹{hotel.pricePerNight}
                            </TableCell>

                            <TableCell>

                                <Button onClick={() => onSelect(hotel)}>
                                    Edit
                                </Button>

                            </TableCell>

                        </TableRow>

                    ))}

                </TableBody>

            </Table>

        </div>
    );
}

// ================= ADD / EDIT HOTEL =================

function AddEditHotel({ hotel }: any) {

    const [formdata, setformdata] = useState({
        hotelName: "",
        location: "",
        pricePerNight: 0,
        availableRooms: 0,
        amenities: "",

    });

    useEffect(() => {

        if (hotel) {

            setformdata({
                hotelName: hotel.hotelName || "",
                location: hotel.location || "",
                pricePerNight: hotel.pricePerNight || 0,
                availableRooms: hotel.availableRooms || 0,
                amenities: hotel.amenities || "",

            });

        } else {

            setformdata({
                hotelName: "",
                location: "",
                pricePerNight: 0,
                availableRooms: 0,
                amenities: "",

            });

        }

    }, [hotel]);

    const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value, type } = e.target;

        setformdata((prev) => ({
            ...prev,
            [name]: type === "number" ? Number(value) : value,
        }));

    };

    const handlesubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        console.log("Hotel Data:", formdata);
        if (hotel) {
    await edithotel(
        hotel.id,
        formdata.hotelName,
        formdata.location,
        formdata.pricePerNight,
        formdata.availableRooms,
        formdata.amenities
    );
    return;
} else {
    await addhotel(
        formdata.hotelName,
        formdata.location,
        formdata.pricePerNight,
        formdata.availableRooms,
        formdata.amenities
    );
}

    };

    return (

        <form
            onSubmit={handlesubmit}
            className="space-y-5 rounded-lg border bg-white p-6 shadow-sm"
        >

            <h3 className="text-lg font-semibold">
                {hotel ? "Edit Hotel" : "Add New Hotel"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="space-y-2">
                    <Label htmlFor="hotelName">Hotel Name</Label>
                    <Input
                        id="hotelName"
                        name="hotelName"
                        value={formdata.hotelName}
                        onChange={handlechange}
                        placeholder="Enter hotel name"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                        id="location"
                        name="location"
                        value={formdata.location}
                        onChange={handlechange}
                        placeholder="Enter hotel location"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="pricePerNight">
                        Price Per Night
                    </Label>
                    <Input
                        id="pricePerNight"
                        name="pricePerNight"
                        type="number"
                        min="0"
                        value={formdata.pricePerNight}
                        onChange={handlechange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="availableRooms">
                        Available Rooms
                    </Label>
                    <Input
                        id="availableRooms"
                        name="availableRooms"
                        type="number"
                        min="0"
                        value={formdata.availableRooms}
                        onChange={handlechange}
                        required
                    />
                </div>

                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="amenities">Amenities</Label>
                    <Input
                        id="amenities"
                        name="amenities"
                        value={formdata.amenities}
                        onChange={handlechange}
                        placeholder="Wi-Fi, Pool, Restaurant..."
                        required
                    />
                </div>

            </div>

            <Button type="submit" className="w-full">
                {hotel ? "Update Hotel" : "Add Hotel"}
            </Button>

        </form>

    );
}


