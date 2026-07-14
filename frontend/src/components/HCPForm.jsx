import { useEffect, useRef, useState } from "react";
import API from "../services/api";

function HCPForm({
  onCreated,
  selectedHCP,
  setSelectedHCP,
  showForm,
  setShowForm
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    specialty: "",
    hospital: ""
  });

  const formRef = useRef(null);

  useEffect(() => {
    if (selectedHCP) {
      setFormData({
        name: selectedHCP.name,
        email: selectedHCP.email,
        city: selectedHCP.city,
        specialty: selectedHCP.specialty,
        hospital: selectedHCP.hospital
      });

      setShowForm(true);

      setTimeout(() => {
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    }
  }, [selectedHCP]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedHCP) {
        await API.put(`/hcp/${selectedHCP.id}`, formData);

        alert("HCP Updated Successfully");

        setSelectedHCP(null);
      } else {
        await API.post("/hcp", formData);

        alert("HCP Created Successfully");
      }

      setFormData({
        name: "",
        email: "",
        city: "",
        specialty: "",
        hospital: ""
      });

      setShowForm(false);

      onCreated();

    } catch (error) {
      console.log(error);

      alert(
        selectedHCP
          ? "Error updating HCP"
          : "Error creating HCP"
      );
    }
  };

  return (
    <div className="p-6">

      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-600 text-white px-5 py-2 rounded mb-5"
      >
        {showForm ? "Close Form" : "+ Add New HCP"}
      </button>

      {showForm && (

        <div
          ref={formRef}
          className="border rounded-lg p-6 shadow-md bg-white"
        >

          <h2 className="text-2xl font-bold mb-4">
            {selectedHCP ? "Edit HCP" : "Add New HCP"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-3"
          >

            <input
              className="border p-2 w-full rounded"
              name="name"
              placeholder="Doctor Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              className="border p-2 w-full rounded"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              className="border p-2 w-full rounded"
              name="specialty"
              placeholder="Specialty"
              value={formData.specialty}
              onChange={handleChange}
            />

            <input
              className="border p-2 w-full rounded"
              name="hospital"
              placeholder="Hospital"
              value={formData.hospital}
              onChange={handleChange}
            />

            <input
              className="border p-2 w-full rounded"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {selectedHCP ? "Update HCP" : "Add HCP"}
            </button>

            {selectedHCP && (

              <button
                type="button"
                onClick={() => {

                  setSelectedHCP(null);

                  setShowForm(false);

                  setFormData({
                    name: "",
                    email: "",
                    city: "",
                    specialty: "",
                    hospital: ""
                  });

                }}
                className="ml-3 bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

            )}

          </form>

        </div>

      )}

    </div>
  );
}

export default HCPForm;