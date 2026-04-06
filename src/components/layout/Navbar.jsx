import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const { role, setRole } = useContext(AppContext);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-gray-900 text-white relative">
      
      <h1 className="font-semibold text-lg">Finance Dashboard</h1>

      <div className="relative">
        
        {/* Button */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md 
          bg-gray-800 hover:bg-gray-700 transition text-sm"
        >
          {role}
          <span className="text-xs">▼</span>
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-2 w-36 bg-gray-800 border border-gray-700 rounded-lg shadow-lg overflow-hidden z-50">
            
            {/* Admin */}
            <div
              onClick={() => {
                setRole("admin");
                setOpen(false);
              }}
              className={`px-4 py-2 text-sm cursor-pointer transition
              ${
                role === "admin"
                  ? "bg-gray-700 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Admin
            </div>

            {/* Viewer */}
            <div
              onClick={() => {
                setRole("viewer");
                setOpen(false);
              }}
              className={`px-4 py-2 text-sm cursor-pointer transition
              ${
                role === "viewer"
                  ? "bg-gray-700 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Viewer
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;