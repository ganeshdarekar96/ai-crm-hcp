import { useEffect, useState } from "react";
import API from "./services/api";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import HCPForm from "./components/HCPForm";
import HCPList from "./components/HCPList";

function App() {
  const [refresh, setRefresh] = useState(0);

  const [hcps, setHcps] = useState([]);

  const [selectedHCP, setSelectedHCP] = useState(null);

  const [showForm, setShowForm] = useState(false);

  const loadHCPs = async () => {
    try {
      const response = await API.get("/hcp");

      setHcps(response.data);
    } catch (error) {
      console.log("Dashboard API ERROR:", error);

      setHcps([]);
    }
  };

  useEffect(() => {
    loadHCPs();
  }, [refresh]);

  return (
    <div>
      <Navbar />

      <Dashboard hcps={hcps} />

      <HCPForm
        onCreated={() => setRefresh((prev) => prev + 1)}
        selectedHCP={selectedHCP}
        setSelectedHCP={setSelectedHCP}
        showForm={showForm}
        setShowForm={setShowForm}
      />

      <HCPList
        refresh={refresh}
        setSelectedHCP={setSelectedHCP}
        setShowForm={setShowForm}
      />
    </div>
  );
}

export default App;