<<<<<<< HEAD
import { useState } from "react";

function Inventory() {
  const [items, setItems] = useState([
    { id: 1, name: "Rice", category: "Grains", quantity: 50, unit: "kg" },
    { id: 2, name: "Milk", category: "Dairy", quantity: 30, unit: "litres" },
    { id: 3, name: "Bread", category: "Bakery", quantity: 20, unit: "packets" },
    {
      id: 4,
      name: "Tomatoes",
      category: "Vegetables",
      quantity: 40,
      unit: "kg",
    },
  ]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "kg",
  });

  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = (e) => {
    e.preventDefault();

    const newItem = {
      ...formData,
      id: Date.now(),
      quantity: Number(formData.quantity),
    };

    setItems([...items, newItem]);

    setFormData({
      name: "",
      category: "",
      quantity: "",
      unit: "kg",
    });

    setShowForm(false);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + amount) }
          : item,
      ),
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="inventory-page">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Inventory Management</h2>
            <p className="text-muted">Manage your hotel's available stock.</p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Stock
          </button>
        </div>

        {/* Add Stock Form */}

        {showForm && (
          <div className="inventory-box mb-4">
            <h5 className="fw-bold mb-3">Add New Stock</h5>

            <form onSubmit={addItem}>
              <div className="row g-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Product name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3">
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Grains">Grains</option>
                    <option value="Dairy">Dairy</option>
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
                    <option value="kg">Kg</option>
                    <option value="litres">Litres</option>
                    <option value="packets">Packets</option>
                    <option value="pieces">Pieces</option>
                    <option value="boxes">Boxes</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <button className="btn btn-success w-100">Save Item</button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Search */}

        <div className="inventory-box mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Inventory Table */}

        <div className="inventory-box">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unit}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>

                      <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      No inventory items found.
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

export default Inventory;
=======
import { useState } from "react";

function Inventory() {
  const [items, setItems] = useState([
    { id: 1, name: "Rice", category: "Grains", quantity: 50, unit: "kg" },
    { id: 2, name: "Milk", category: "Dairy", quantity: 30, unit: "litres" },
    { id: 3, name: "Bread", category: "Bakery", quantity: 20, unit: "packets" },
    {
      id: 4,
      name: "Tomatoes",
      category: "Vegetables",
      quantity: 40,
      unit: "kg",
    },
  ]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "kg",
  });

  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = (e) => {
    e.preventDefault();

    const newItem = {
      ...formData,
      id: Date.now(),
      quantity: Number(formData.quantity),
    };

    setItems([...items, newItem]);

    setFormData({
      name: "",
      category: "",
      quantity: "",
      unit: "kg",
    });

    setShowForm(false);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + amount) }
          : item,
      ),
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="inventory-page">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Inventory Management</h2>
            <p className="text-muted">Manage your hotel's available stock.</p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Stock
          </button>
        </div>

        {/* Add Stock Form */}

        {showForm && (
          <div className="inventory-box mb-4">
            <h5 className="fw-bold mb-3">Add New Stock</h5>

            <form onSubmit={addItem}>
              <div className="row g-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Product name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3">
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Grains">Grains</option>
                    <option value="Dairy">Dairy</option>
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
                    <option value="kg">Kg</option>
                    <option value="litres">Litres</option>
                    <option value="packets">Packets</option>
                    <option value="pieces">Pieces</option>
                    <option value="boxes">Boxes</option>
                  </select>
                </div>

                <div className="col-md-2">
                  <button className="btn btn-success w-100">Save Item</button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Search */}

        <div className="inventory-box mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Inventory Table */}

        <div className="inventory-box">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unit}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>

                      <button
                        className="btn btn-sm btn-outline-secondary me-2"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      No inventory items found.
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

export default Inventory;
>>>>>>> origin/main
