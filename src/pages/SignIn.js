import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        alert(data.message);

        if (res.ok) {
          localStorage.setItem("isLoggedIn", "true");
          navigate("/");
          window.location.reload();
        }
      } catch (err) {
        alert("Login failed");
      }
    }
  };


  return (
    <div className="flex h-screen">
      {/* LEFT SECTION */}
      <div className="w-1/2 p-12 flex flex-col justify-center">
        <p
          className="text-gray-500 mb-6 cursor-pointer"
          onClick={() => navigate("/")}
        >
          ← Back to home
        </p>

        {/* Logo */}
        <div className="flex items-center mb-8">
          <div className="bg-orange-500 text-white p-3 rounded-xl mr-3">
            🍳
          </div>
          <div>
            <h2 className="text-2xl font-bold">GharKaKhana</h2>
            <p className="text-gray-500">Welcome back!</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-full mb-8">
          <button className="w-1/2 bg-white rounded-full py-2 font-semibold">
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="w-1/2 py-2 text-gray-500"
          >
            Sign Up
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="text"
            placeholder="Enter your email"
            className="w-full border rounded-lg p-3 mb-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mb-3">{errors.email}</p>
          )}

          {/* Password */}
          <label className="block mb-1 font-medium">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full border rounded-lg p-3 mb-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="absolute right-4 top-3 cursor-pointer text-sm text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mb-4">{errors.password}</p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-xl text-lg font-semibold mt-4"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="text-center mt-6 text-gray-500">
          Don&apos;t have an account?{" "}
          <span
            className="text-orange-500 cursor-pointer font-semibold"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-1/2 bg-orange-500 text-white flex flex-col items-center justify-center text-center px-16">
        <div className="bg-white/20 p-6 rounded-3xl mb-6 text-5xl">🍳</div>
        <h2 className="text-4xl font-bold mb-4">Discover Delicious Food</h2>
        <p className="text-lg">
          Explore hundreds of cloud kitchens near you. Order your favorite
          cuisines and get them delivered fresh.
        </p>
      </div>
    </div>
  );
}
