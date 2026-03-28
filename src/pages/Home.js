import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
    const [location, setLocation] = useState("");
    const navigate = useNavigate();

    return (
        <div className="w-full">

            {/* ================= HERO SECTION ================= */}
            <section className="bg-[#fffaf6] py-20">
                <div className="max-w-6xl mx-auto text-center px-4">
                    <h1 className="text-5xl font-bold leading-tight">
                        Discover Amazing{" "}
                        <span className="text-orange-500">Cloud Kitchens</span> Near You
                    </h1>

                    <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
                        Order delicious meals from the best cloud kitchens in your area.
                        Fresh food, fast delivery, endless choices.
                    </p>

                    {/* Search */}
                    <div className="mt-8 flex justify-center">
                        <input
                            type="text"
                            placeholder="Enter your delivery location..."
                            className="border border-gray-300 px-4 py-3 w-80 rounded-l-md focus:outline-none"
                            onChange={(e) => setLocation(e.target.value)}
                        />
                        <button
                            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-r-md"
                            onClick={() => navigate("/kitchens", { state: location })}
                        >
                            Search
                        </button>
                    </div>

                    {/* Popular */}
                    <div className="mt-6 flex flex-wrap justify-center items-center gap-3">
                        <span className="text-gray-500 font-medium">Popular:</span>
                        {["Indian", "Chinese", "Italian", "Mexican", "Thai", "Japanese"].map(
                            (item, i) => (
                                <span
                                    key={i}
                                    className="bg-white border px-4 py-1 rounded-full text-sm shadow-sm"
                                >
                                    {item}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* ================= STATS STRIP ================= */}
            <section className="bg-orange-500 py-10">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
                    {[
                        ["500+", "Cloud Kitchens"],
                        ["50K+", "Happy Customers"],
                        ["100+", "Cities Covered"],
                        ["4.8", "Average Rating"],
                    ].map(([num, label], i) => (
                        <div key={i}>
                            <h2 className="text-3xl font-bold">{num}</h2>
                            <p className="text-sm">{label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= WHY CHOOSE ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center">
                        Why Choose <span className="text-orange-500">GharKaKhana?</span>
                    </h2>

                    <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
                        We connect you with the best cloud kitchens, ensuring quality,
                        convenience, and satisfaction with every order.
                    </p>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Location Based",
                                desc: "Find cloud kitchens near you with real-time availability and delivery estimates.",
                            },
                            {
                                title: "Quality Kitchens",
                                desc: "Curated selection of professional cloud kitchens with verified hygiene standards.",
                            },
                            {
                                title: "Fast Delivery",
                                desc: "Get your food delivered hot and fresh within 30–45 minutes.",
                            },
                            {
                                title: "Rated & Reviewed",
                                desc: "Make informed choices with genuine customer ratings and reviews.",
                            },
                            {
                                title: "Safe & Secure",
                                desc: "Your payments and data are protected with industry-grade security.",
                            },
                            {
                                title: "Live Tracking",
                                desc: "Track your order in real-time from kitchen to your doorstep.",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition"
                            >
                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= KITCHEN OWNER CTA ================= */}
            <section className="bg-[#fffaf6] py-20">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold">
                        Are You a <span className="text-orange-500">Kitchen Owner?</span>
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Partner with GharKaKhana and reach thousands of hungry customers.
                        Grow your business with our platform.
                    </p>

                    <div className="mt-8 flex justify-center gap-4">
                        <button
                            className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600"
                            onClick={() => navigate("/signup")}
                        >
                            Register Your Kitchen
                        </button>

                        <button
                            className="border border-orange-500 text-orange-500 px-6 py-3 rounded-md hover:bg-orange-50"
                            onClick={() => navigate("/learn-more")}
                        >
                            Learn More
                        </button>
                    </div>

                </div>
            </section>

        </div>
    );
}
