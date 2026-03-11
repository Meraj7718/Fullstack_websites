import { useState, useEffect } from "react";
import { getServices, bookService } from "../api/api";
import toast from "react-hot-toast";

function BookService() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    service_id: "",
    problem: "",
    date: "",
  });

//   useEffect(() => {
//     getServices()
//       .then((res) => setServices(res.data))
//       .catch(() => console.log("Failed to fetch services"));
//   }, []);
    useEffect(() => {
     getServices()
    .then((res) => {
      console.log("SERVICES DATA:", res.data);
      setServices(res.data);
    })
    .catch((err) => console.log("Error:", err));
}, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    await bookService({
      ...form,
      service_id: Number(form.service_id),
    });

    toast.success("Booking submitted successfully!");

    setForm({
      name: "",
      phone: "",
      address: "",
      service_id: "",
      problem: "",
      date: "",
    });

  } catch (error) {
    toast.error("Something went wrong");
  }

  setLoading(false);
};

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Book a Service
        </h2>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center">
            ✅ Booking submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            name="phone"
            value={form.phone}
            placeholder="Phone Number"
            onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setForm({ ...form, phone: value });
        }}
            maxLength={10}
            required
            className="w-full border p-3 rounded-lg"
/>

          <input
            name="address"
            value={form.address}
            placeholder="Address"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            name="service_id"
            value={form.service_id}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <textarea
            name="problem"
            value={form.problem}
            placeholder="Describe the issue"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Booking"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookService;