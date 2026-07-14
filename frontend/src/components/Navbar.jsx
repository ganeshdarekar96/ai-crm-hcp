import { FaUserDoctor } from "react-icons/fa6";

function Navbar() {
  return (
    <div className="bg-blue-700 text-white shadow-lg">

      <div className="max-w-7xl mx-auto p-5 flex justify-between items-center">

        <div className="flex items-center gap-3">

          <FaUserDoctor size={34} />

          <div>

            <h1 className="text-2xl font-bold">
              AI CRM HCP
            </h1>

            <p className="text-sm text-blue-100">
              AI Powered Healthcare CRM
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;