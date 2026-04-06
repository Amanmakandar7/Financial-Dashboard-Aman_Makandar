import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4">
      
      <h2 className="text-xl font-bold mb-6">Menu</h2>

      <ul className="space-y-2">

        {/* Overview */}
        <li>
          <NavLink to="/">
            {({ isActive }) => (
              <div
                className={`relative px-4 py-2 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {/* Blue active line */}
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r"></span>
                )}

                Overview
              </div>
            )}
          </NavLink>
        </li>

        {/* Transactions */}
        <li>
          <NavLink to="/transactions">
            {({ isActive }) => (
              <div
                className={`relative px-4 py-2 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r"></span>
                )}

                Transactions
              </div>
            )}
          </NavLink>
        </li>

        {/* Insights */}
        <li>
          <NavLink to="/insights">
            {({ isActive }) => (
              <div
                className={`relative px-4 py-2 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r"></span>
                )}

                Insights
              </div>
            )}
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;