import {
    FaUserDoctor,
    FaHospital,
    FaLocationDot,
    FaStethoscope
  } from "react-icons/fa6";
  
  function Dashboard({ hcps }) {
  
    const totalDoctors = hcps.length;
  
    const hospitals = new Set(hcps.map(hcp => hcp.hospital)).size;
  
    const cities = new Set(hcps.map(hcp => hcp.city)).size;
  
    const specialties = new Set(hcps.map(hcp => hcp.specialty)).size;
  
    const cards = [
      {
        title: "Doctors",
        value: totalDoctors,
        icon: <FaUserDoctor size={30} />
      },
      {
        title: "Hospitals",
        value: hospitals,
        icon: <FaHospital size={30} />
      },
      {
        title: "Cities",
        value: cities,
        icon: <FaLocationDot size={30} />
      },
      {
        title: "Specialties",
        value: specialties,
        icon: <FaStethoscope size={30} />
      }
    ];
  
    return (
  
      <div className="max-w-7xl mx-auto p-6">
  
        <h2 className="text-3xl font-bold mb-6">
          Dashboard
        </h2>
  
        <div className="grid md:grid-cols-4 gap-5">
  
          {cards.map((card) => (
  
            <div
              key={card.title}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
  
              <div className="flex justify-between items-center">
  
                <div>
  
                  <p className="text-gray-500">
                    {card.title}
                  </p>
  
                  <h2 className="text-4xl font-bold mt-2">
                    {card.value}
                  </h2>
  
                </div>
  
                <div className="text-blue-600">
                  {card.icon}
                </div>
  
              </div>
  
            </div>
  
          ))}
  
        </div>
  
      </div>
  
    );
  
  }
  
  export default Dashboard;