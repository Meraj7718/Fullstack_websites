import { useEffect, useState } from "react";
import { getServices } from "../api/api";

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices()
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">
      Our Services
    </h2>

    <div className="grid gap-8 md:grid-cols-3">
      {services.map((service) => (
        <div
          key={service.id}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
        >
          <h3 className="text-xl font-semibold mb-3">
            {service.name}
          </h3>
          <p className="text-gray-600 mb-4">
            {service.description}
          </p>
          <a
            href="/book"
            className="text-blue-600 font-semibold hover:underline"
          >
            Book Service →
          </a>
        </div>
      ))}
    </div>
  </div>
</div>
  );
}

export default Services;