<<<<<<< HEAD
import { useState } from "react";

function StockExchange() {
  const [offers, setOffers] = useState([
    {
      id: 1,
      hotel: "Grand Palace Hotel",
      product: "Fresh Milk",
      category: "Dairy",
      quantity: 30,
      unit: "Litres",
      price: 50,
      status: "Available",
    },
    {
      id: 2,
      hotel: "Royal Garden Hotel",
      product: "Rice",
      category: "Grains",
      quantity: 100,
      unit: "Kg",
      price: 45,
      status: "Available",
    },
    {
      id: 3,
      hotel: "Sunrise Hotel",
      product: "Tomatoes",
      category: "Vegetables",
      quantity: 25,
      unit: "Kg",
      price: 30,
      status: "Available",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    product: "",
    category: "",
    quantity: "",
    unit: "Kg",
    price: "",
  });

  const [requests, setRequests] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addOffer = (e) => {
    e.preventDefault();

    const newOffer = {
      ...formData,
      id: Date.now(),
      hotel: "My Hotel",
      quantity: Number(formData.quantity),
      price: Number(formData.price),
      status: "Available",
    };

    setOffers([...offers, newOffer]);

    setFormData({
      product: "",
      category: "",
      quantity: "",
      unit: "Kg",
      price: "",
    });

    setShowForm(false);
  };

  const requestStock = (offer) => {
    setRequests([
      ...requests,
      {
        id: Date.now(),
        product: offer.product,
        hotel: offer.hotel,
        status: "Pending",
      },
    ]);

    alert(`Request sent for ${offer.product}`);
  };

  return (
    <div className="stock-page">
      <div className="container py-4">
        {/* Header */}

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Stock Exchange</h2>
            <p className="text-muted">
              Share surplus inventory with connected hotels.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            + Offer Stock
          </button>
        </div>

        {/* Offer Form */}

        {showForm && (
          <div className="stock-box mb-4">
            <h5 className="fw-bold mb-3">Create Stock Offer</h5>

            <form onSubmit={addOffer}>
              <div className="row g-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="product"
                    className="form-control"
                    placeholder="Product name"
                    value={formData.product}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-2">
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Category</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Grains">Grains</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    placeholder="Quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-2">
                  <select
                    name="unit"
                    className="form-select"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    <option value="Kg">Kg</option>
                    <option value="Litres">Litres</option>
                    <option value="Packets">Packets</option>
                    <option value="Pieces">Pieces</option>
                    <option value="Boxes">Boxes</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="Price per unit"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-1">
                  <button className="btn btn-success w-100">Add</button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Available Offers */}

        <div className="stock-box mb-4">
          <h4 className="fw-bold mb-3">Available Stock Offers</h4>

          <div className="row g-4">
            {offers.map((offer) => (
              <div className="col-md-6 col-lg-4" key={offer.id}>
                <div className="offer-card">
                  <div className="d-flex justify-content-between">
                    <span className="offer-category">{offer.category}</span>

                    <span className="available-status">{offer.status}</span>
                  </div>

                  <h5 className="fw-bold mt-3">{offer.product}</h5>

                  <p className="text-muted">🏨 {offer.hotel}</p>

                  <h4 className="fw-bold">
                    {offer.quantity} {offer.unit}
                  </h4>

                  <p className="text-primary fw-semibold">
                    ₹{offer.price} / {offer.unit}
                  </p>

                  <button
                    className="btn btn-outline-primary w-100"
                    onClick={() => requestStock(offer)}
                  >
                    Request Stock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Requests */}

        <div className="stock-box">
          <h4 className="fw-bold mb-3">My Stock Requests</h4>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Hotel</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.length > 0 ? (
                  requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.product}</td>
                      <td>{request.hotel}</td>
                      <td>
                        <span className="status-badge pending">
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-4">
                      No stock requests yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockExchange;
=======
import { useState } from "react";

function StockExchange() {
  const [offers, setOffers] = useState([
    {
      id: 1,
      hotel: "Grand Palace Hotel",
      product: "Fresh Milk",
      category: "Dairy",
      quantity: 30,
      unit: "Litres",
      price: 50,
      status: "Available",
    },
    {
      id: 2,
      hotel: "Royal Garden Hotel",
      product: "Rice",
      category: "Grains",
      quantity: 100,
      unit: "Kg",
      price: 45,
      status: "Available",
    },
    {
      id: 3,
      hotel: "Sunrise Hotel",
      product: "Tomatoes",
      category: "Vegetables",
      quantity: 25,
      unit: "Kg",
      price: 30,
      status: "Available",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    product: "",
    category: "",
    quantity: "",
    unit: "Kg",
    price: "",
  });

  const [requests, setRequests] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addOffer = (e) => {
    e.preventDefault();

    const newOffer = {
      ...formData,
      id: Date.now(),
      hotel: "My Hotel",
      quantity: Number(formData.quantity),
      price: Number(formData.price),
      status: "Available",
    };

    setOffers([...offers, newOffer]);

    setFormData({
      product: "",
      category: "",
      quantity: "",
      unit: "Kg",
      price: "",
    });

    setShowForm(false);
  };

  const requestStock = (offer) => {
    setRequests([
      ...requests,
      {
        id: Date.now(),
        product: offer.product,
        hotel: offer.hotel,
        status: "Pending",
      },
    ]);

    alert(`Request sent for ${offer.product}`);
  };

  return (
    <div className="stock-page">
      <div className="container py-4">
        {/* Header */}

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Stock Exchange</h2>
            <p className="text-muted">
              Share surplus inventory with connected hotels.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            + Offer Stock
          </button>
        </div>

        {/* Offer Form */}

        {showForm && (
          <div className="stock-box mb-4">
            <h5 className="fw-bold mb-3">Create Stock Offer</h5>

            <form onSubmit={addOffer}>
              <div className="row g-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="product"
                    className="form-control"
                    placeholder="Product name"
                    value={formData.product}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-2">
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Category</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Grains">Grains</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    placeholder="Quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-2">
                  <select
                    name="unit"
                    className="form-select"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    <option value="Kg">Kg</option>
                    <option value="Litres">Litres</option>
                    <option value="Packets">Packets</option>
                    <option value="Pieces">Pieces</option>
                    <option value="Boxes">Boxes</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="Price per unit"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-1">
                  <button className="btn btn-success w-100">Add</button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Available Offers */}

        <div className="stock-box mb-4">
          <h4 className="fw-bold mb-3">Available Stock Offers</h4>

          <div className="row g-4">
            {offers.map((offer) => (
              <div className="col-md-6 col-lg-4" key={offer.id}>
                <div className="offer-card">
                  <div className="d-flex justify-content-between">
                    <span className="offer-category">{offer.category}</span>

                    <span className="available-status">{offer.status}</span>
                  </div>

                  <h5 className="fw-bold mt-3">{offer.product}</h5>

                  <p className="text-muted">🏨 {offer.hotel}</p>

                  <h4 className="fw-bold">
                    {offer.quantity} {offer.unit}
                  </h4>

                  <p className="text-primary fw-semibold">
                    ₹{offer.price} / {offer.unit}
                  </p>

                  <button
                    className="btn btn-outline-primary w-100"
                    onClick={() => requestStock(offer)}
                  >
                    Request Stock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Requests */}

        <div className="stock-box">
          <h4 className="fw-bold mb-3">My Stock Requests</h4>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Hotel</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.length > 0 ? (
                  requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.product}</td>
                      <td>{request.hotel}</td>
                      <td>
                        <span className="status-badge pending">
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-4">
                      No stock requests yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockExchange;
>>>>>>> origin/main
