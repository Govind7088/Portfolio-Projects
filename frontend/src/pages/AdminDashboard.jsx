import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data
  const fetchContacts = async () => {
    setLoading(true);

    const res = await fetch("http://127.0.0.1:8000/admin/contacts?username=Govind&password=4321");

    const data = await res.json();
    // Handle error response
    if (!res.ok) {
      alert(data.detail || "Unauthorized");
      setContacts([]);
      setLoading(false);
      return;
    }
    //Ensure array
    setContacts(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  // Delete contact
  const deleteContact = async (id) => {
    await fetch(`http://127.0.0.1:8000/admin/contacts/${id}`, {
      method: "DELETE"
    });

    // Refresh list
    fetchContacts();
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (!isAdmin) {
      navigate("/admin");
    }
  }, []);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin");
  };

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2>Admin Dashboard</h2>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {/* Loading */}
            {loading && (
              <tr>
                <td colSpan="5">Loading...</td>
              </tr>
            )}

            {/* No Data */}
            {!loading && Array.isArray(contacts) && contacts.length === 0 && (
              <tr>
                <td colSpan="5">No messages found</td>
              </tr>
            )}

            {/* Data */}
            {!loading && Array.isArray(contacts) && contacts.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.message}</td>
                <td>
                  <button onClick={() => deleteContact(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;