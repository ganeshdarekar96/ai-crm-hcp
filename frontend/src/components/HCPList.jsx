import { useEffect, useState } from "react";
import API from "../services/api";

function HCPList({ refresh, setSelectedHCP }) {
  const [hcps, setHcps] = useState([]);
  const [search, setSearch] = useState("");
  const [summary, setSummary] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHCPs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/hcp");
      setHcps(response.data);
    } catch (error) {
      console.log(error);
      setHcps([]);
      setError("Failed to load HCP data");
    } finally {
      setLoading(false);
    }
  };

  const deleteHCP = async (id) => {
    try {
      await API.delete(`/hcp/${id}`);
      fetchHCPs();
    } catch (error) {
      console.log(error);
    }
  };

  const getSummary = async (id) => {
    try {
      const response = await API.get(`/hcp/${id}/summary`);
      setSummary(response.data.summary);
      setShowModal(true);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHCPs();
  }, [refresh]);

  const filteredHCPs = hcps.filter((hcp) =>
    hcp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        👨‍⚕️ Healthcare Professionals
      </h1>

      <input
        className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="🔍 Search doctor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && (
        <p className="text-blue-600 font-semibold">
          Loading HCPs...
        </p>
      )}

      {error && (
        <p className="text-red-600 font-semibold">
          {error}
        </p>
      )}

      {!loading && !error && filteredHCPs.length === 0 && (
        <p className="text-gray-500">
          No HCP Found
        </p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredHCPs.map((hcp) => (

          <div
            key={hcp.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-6"
          >

            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              👨‍⚕️ {hcp.name}
            </h2>

            <p className="mb-2">
              🩺 <strong>Specialty:</strong> {hcp.specialty}
            </p>

            <p className="mb-2">
              🏥 <strong>Hospital:</strong> {hcp.hospital}
            </p>

            <p className="mb-2">
              📍 <strong>City:</strong> {hcp.city}
            </p>

            <p className="mb-5">
              📧 <strong>Email:</strong> {hcp.email}
            </p>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() => setSelectedHCP(hcp)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
              >
                Edit
              </button>

              <button
                onClick={() => deleteHCP(hcp.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
              >
                Delete
              </button>

              <button
                onClick={() => getSummary(hcp.id)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
              >
                AI Summary
              </button>

            </div>

          </div>

        ))}

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">

          <div className="bg-white rounded-xl shadow-xl p-6 max-w-xl w-full">

            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              🤖 AI HCP Summary
            </h2>

            <p className="leading-7 text-gray-700">
              {summary}
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default HCPList;