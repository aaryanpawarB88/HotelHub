<<<<<<< HEAD
import { useState } from "react";

function Communication() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Grand Palace Hotel",
      receiver: "My Hotel",
      message: "We have extra rice stock available.",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "Royal Garden Hotel",
      receiver: "My Hotel",
      message: "We need additional housekeeping staff.",
      time: "11:15 AM",
    },
  ]);

  const [formData, setFormData] = useState({
    receiver: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendMessage = (e) => {
    e.preventDefault();

    const newMessage = {
      id: Date.now(),
      sender: "My Hotel",
      receiver: formData.receiver,
      message: formData.message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);

    setFormData({
      receiver: "",
      message: "",
    });

    alert("Message sent successfully!");
  };

  return (
    <div className="communication-page container">
      <h2>Communication</h2>
      <p>Communicate with other hotels in the HOTEL HUB network.</p>

      {/* Send Message */}
      <div className="communication-box">
        <h4>Send Message</h4>

        <form onSubmit={sendMessage}>
          <select
            name="receiver"
            value={formData.receiver}
            onChange={handleChange}
            required
          >
            <option value="">Select Hotel</option>
            <option value="Grand Palace Hotel">Grand Palace Hotel</option>
            <option value="Royal Garden Hotel">Royal Garden Hotel</option>
            <option value="Sunrise Hotel">Sunrise Hotel</option>
            <option value="Green Valley Hotel">Green Valley Hotel</option>
          </select>

          <textarea
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>

      {/* Message History */}
      <div className="communication-box">
        <h4>Message History</h4>

        {messages.length === 0 ? (
          <p>No messages available.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Message</th>
                  <th>Time</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id}>
                    <td>{msg.sender}</td>
                    <td>{msg.receiver}</td>
                    <td>{msg.message}</td>
                    <td>{msg.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Communication;
=======
import { useState } from "react";

function Communication() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Grand Palace Hotel",
      receiver: "My Hotel",
      message: "We have extra rice stock available.",
      time: "10:30 AM",
    },
    {
      id: 2,
      sender: "Royal Garden Hotel",
      receiver: "My Hotel",
      message: "We need additional housekeeping staff.",
      time: "11:15 AM",
    },
  ]);

  const [formData, setFormData] = useState({
    receiver: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendMessage = (e) => {
    e.preventDefault();

    const newMessage = {
      id: Date.now(),
      sender: "My Hotel",
      receiver: formData.receiver,
      message: formData.message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);

    setFormData({
      receiver: "",
      message: "",
    });

    alert("Message sent successfully!");
  };

  return (
    <div className="communication-page container">
      <h2>Communication</h2>
      <p>Communicate with other hotels in the HOTEL HUB network.</p>

      {/* Send Message */}
      <div className="communication-box">
        <h4>Send Message</h4>

        <form onSubmit={sendMessage}>
          <select
            name="receiver"
            value={formData.receiver}
            onChange={handleChange}
            required
          >
            <option value="">Select Hotel</option>
            <option value="Grand Palace Hotel">Grand Palace Hotel</option>
            <option value="Royal Garden Hotel">Royal Garden Hotel</option>
            <option value="Sunrise Hotel">Sunrise Hotel</option>
            <option value="Green Valley Hotel">Green Valley Hotel</option>
          </select>

          <textarea
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>

      {/* Message History */}
      <div className="communication-box">
        <h4>Message History</h4>

        {messages.length === 0 ? (
          <p>No messages available.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Message</th>
                  <th>Time</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id}>
                    <td>{msg.sender}</td>
                    <td>{msg.receiver}</td>
                    <td>{msg.message}</td>
                    <td>{msg.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Communication;
>>>>>>> origin/main
