import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function SignUp() {
  const [role, setRole] = useState("Customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = location.pathname === "/signup";

  // ========== VALIDATION ==========
  const validate = () => {
    const newErrors = {};

    if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email address";
    }

    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
  if (!validate()) return;

  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role,
        email,
        password,
      }),
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) navigate("/signin");
  } catch (err) {
    alert("Something went wrong");
  }
};


  return (
    <div className="flex min-h-screen bg-[#fffaf6]">

      {/* LEFT SECTION */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-10 lg:px-20">

        {/* Back
        <button
          onClick={() => navigate("/")}
          className="text-sm text-gray-500 mb-6"
        >
          ← Back to home
        </button> */}

        {/* Logo */}
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-orange-500 text-white rounded-md p-2">
            🍽️
          </div>
          <h1 className="text-xl font-bold">GharKaKhana</h1>
        </div>

        <p className="text-gray-500 mb-6">Create your account</p>

        {/* TABS */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => navigate("/signin")}
            className={`w-1/2 py-2 text-sm rounded-md ${!isSignup ? "bg-white shadow font-medium" : "text-gray-500"
              }`}
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className={`w-1/2 py-2 text-sm rounded-md ${isSignup ? "bg-white shadow font-medium" : "text-gray-500"
              }`}
          >
            Sign Up
          </button>
        </div>

        {/* ROLE */}
        <p className="text-sm text-gray-500 mb-2">I am a</p>
        <div className="flex gap-4 mb-6">
          {["Customer", "Seller"].map((item) => (
            <button
              key={item}
              onClick={() => setRole(item)}
              className={`flex-1 border rounded-lg py-3 text-sm font-medium ${role === item
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-gray-300"
                }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* INPUTS */}
        <div className="space-y-4">

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 cursor-pointer text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

        </div>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg mt-6 font-medium"
        >
          Create Account
        </button>

        {/* FOOTER */}
        <p className="text-sm text-gray-500 text-center mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/signin")}
            className="text-orange-500 cursor-pointer hover:underline"
          >
            Sign in
          </span>
        </p>
      </div>

      {/* RIGHT SECTION */}
      <div className="hidden md:flex w-1/2 bg-orange-500 text-white items-center justify-center">
        <div className="text-center px-10">
          <div className="bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6">
            🍽️
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Discover Delicious Food
          </h2>
          <p className="text-orange-100 max-w-md">
            Explore hundreds of cloud kitchens near you. Order your favorite
            cuisines and get them delivered fresh.
          </p>
        </div>
      </div>

    </div>
  );
}
