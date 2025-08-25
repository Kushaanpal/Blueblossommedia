import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/70 backdrop-blur-md shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo / Brand */}
      <div className="flex items-center space-x-6">
          <img 
     src="/logo.jpg" // 👈 replace with your logo path or link
    alt="BlueBlossom Logo"
    className="w-16 h-16 object-contain"
  />
        <Link to="/" className="text-2xl font-extrabold text-blue-400 hover:text-blue-300 transition">BlueBlossom Media
        </Link>
      </div>

      {/* Links / User Actions */}
      <div className="flex items-center space-x-6 text-gray-200">
        <Link to="/" className="hover:text-blue-400 transition">Home</Link>
        <Link to="/services" className="hover:text-blue-400 transition">Services</Link>
        <Link to="/about" className="hover:text-blue-400 transition">About</Link>
        <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>

        {user ? (
          <>
            <span className=" font-semibold hidden md:inline text-gray-300">
              Hello, <span className="font-semibold text-white">{user.name}</span>
            </span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-xl border border-blue-400 hover:bg-blue-600 hover:text-white text-blue-400 shadow transition"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
