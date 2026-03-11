// 

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBookings, updateBookingStatus } from "../api/api";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchBookings();
  }, [navigate]);

  const fetchBookings = async () => {
    try {
      const res = await getBookings();
      setBookings(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      fetchBookings(); // refresh
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {loading && <p>Loading bookings...</p>}

      {!loading && bookings.length === 0 && (
        <p className="text-gray-500">No bookings found.</p>
      )}

      <div className="grid gap-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white p-6 rounded-xl shadow border"
          >
            <div className="grid md:grid-cols-2 gap-2">
              <p><strong>Name:</strong> {b.name}</p>
              <p><strong>Phone:</strong> {b.phone}</p>
              <p><strong>Service:</strong> {b.service_id}</p>
              <p><strong>Date:</strong> {b.date}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-white text-sm ${
                    b.status === "Approved"
                      ? "bg-green-500"
                      : b.status === "Rejected"
                      ? "bg-red-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {b.status}
                </span>
              </p>
            </div>

            {b.status === "Pending" && (
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => handleStatusChange(b.id, "Approved")}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleStatusChange(b.id, "Rejected")}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;