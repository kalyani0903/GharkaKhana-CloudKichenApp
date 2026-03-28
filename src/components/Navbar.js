import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate("/");   // ⬅ go back to Home
        window.location.reload();
    };

    return (
        <div className="flex justify-between items-center px-10 py-4 shadow">

            {/* Logo */}
            <h1 className="text-2xl font-bold text-orange-500">
                GharKaKhana
            </h1>

            {/* Right Menu */}
            <div className="flex items-center space-x-6 relative">
                <Link to="/">Home</Link>
                <Link to="/kitchens">Explore Kitchens</Link>

                {!isLoggedIn ? (
                    <>
                        <Link to="/signin">Login</Link>
                        <Link
                            to="/signup"
                            className="bg-orange-500 text-white px-4 py-2 rounded"
                        >
                            Get Started
                        </Link>
                    </>
                ) : (
                    <>
                        {/* Profile Icon */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center text-lg"
                        >
                            👤
                        </button>

                        {/* Dropdown */}
                        {open && (
                            <div className="absolute right-0 top-14 w-40 bg-white shadow-lg rounded border">
                                <Link
                                    to="/orders"
                                    className="block px-4 py-2 hover:bg-gray-100"
                                    onClick={() => setOpen(false)}
                                >
                                    Order History
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
