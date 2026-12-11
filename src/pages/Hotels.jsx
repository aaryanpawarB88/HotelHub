<<<<<<< HEAD
import { useState } from "react";

function Hotels() {
  const [hotels] = useState([
    {
      id: 1,
      name: "Grand Palace Hotel",
      location: "Pune",
      rooms: 50,
      category: "Luxury",
      status: "Connected",
    },
    {
      id: 2,
      name: "Royal Garden Hotel",
      location: "Mumbai",
      rooms: 35,
      category: "Premium",
      status: "Connected",
    },
    {
      id: 3,
      name: "Sunrise Hotel",
      location: "Nashik",
      rooms: 25,
      category: "Standard",
      status: "Connected",
    },
    {
      id: 4,
      name: "Green Valley Hotel",
      location: "Kolhapur",
      rooms: 40,
      category: "Premium",
      status: "Connected",
    },
  ]);

  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const viewHotel = (hotel) => {
    alert(
      "Hotel Name: " +
        hotel.name +
        "\nLocation: " +
        hotel.location +
        "\nRooms: " +
        hotel.rooms +
        "\nCategory: " +
        hotel.category,
    );
  };

  const filteredHotels = hotels.filter((hotel) => {
    return (
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.location.toLowerCase().includes(search.toLowerCase()) ||
      hotel.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="hotels-page container">
      <h2>Hotels Network</h2>
      <p>Connect and collaborate with other hotels in the HOTEL HUB network.</p>

      {/* Search Hotels */}
      <div className="hotels-box">
        <h4>Search Hotels</h4>

        <input
          type="text"
          placeholder="Search by hotel name, location or category"
          value={search}
          onChange={handleChange}
        />
      </div>

      {/* Registered Hotels */}
      <div className="hotels-box">
        <h4>Connected Hotels</h4>

        <div className="row">
          {filteredHotels.length === 0 ? (
            <p>No hotels found.</p>
          ) : (
            filteredHotels.map((hotel) => (
              <div className="col-md-4 mb-3" key={hotel.id}>
                <div className="hotel-card">
                  <h5>{hotel.name}</h5>

                  <p>
                    <strong>Location:</strong> {hotel.location}
                  </p>

                  <p>
                    <strong>Rooms:</strong> {hotel.rooms}
                  </p>

                  <p>
                    <strong>Category:</strong> {hotel.category}
                  </p>

                  <span className="hotel-status">{hotel.status}</span>

                  <button
                    className="btn btn-success mt-3 w-100"
                    onClick={() => viewHotel(hotel)}
                  >
                    View Hotel
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Hotels;
=======
import { useState } from "react";

function Hotels() {
  const [hotels] = useState([
    {
      id: 1,
      name: "Grand Palace Hotel",
      location: "Pune",
      rooms: 50,
      category: "Luxury",
      status: "Connected",
    },
    {
      id: 2,
      name: "Royal Garden Hotel",
      location: "Mumbai",
      rooms: 35,
      category: "Premium",
      status: "Connected",
    },
    {
      id: 3,
      name: "Sunrise Hotel",
      location: "Nashik",
      rooms: 25,
      category: "Standard",
      status: "Connected",
    },
    {
      id: 4,
      name: "Green Valley Hotel",
      location: "Kolhapur",
      rooms: 40,
      category: "Premium",
      status: "Connected",
    },
  ]);

  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const viewHotel = (hotel) => {
    alert(
      "Hotel Name: " +
        hotel.name +
        "\nLocation: " +
        hotel.location +
        "\nRooms: " +
        hotel.rooms +
        "\nCategory: " +
        hotel.category,
    );
  };

  const filteredHotels = hotels.filter((hotel) => {
    return (
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.location.toLowerCase().includes(search.toLowerCase()) ||
      hotel.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="hotels-page container">
      <h2>Hotels Network</h2>
      <p>Connect and collaborate with other hotels in the HOTEL HUB network.</p>

      {/* Search Hotels */}
      <div className="hotels-box">
        <h4>Search Hotels</h4>

        <input
          type="text"
          placeholder="Search by hotel name, location or category"
          value={search}
          onChange={handleChange}
        />
      </div>

      {/* Registered Hotels */}
      <div className="hotels-box">
        <h4>Connected Hotels</h4>

        <div className="row">
          {filteredHotels.length === 0 ? (
            <p>No hotels found.</p>
          ) : (
            filteredHotels.map((hotel) => (
              <div className="col-md-4 mb-3" key={hotel.id}>
                <div className="hotel-card">
                  <h5>{hotel.name}</h5>

                  <p>
                    <strong>Location:</strong> {hotel.location}
                  </p>

                  <p>
                    <strong>Rooms:</strong> {hotel.rooms}
                  </p>

                  <p>
                    <strong>Category:</strong> {hotel.category}
                  </p>

                  <span className="hotel-status">{hotel.status}</span>

                  <button
                    className="btn btn-success mt-3 w-100"
                    onClick={() => viewHotel(hotel)}
                  >
                    View Hotel
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Hotels;
>>>>>>> origin/main
