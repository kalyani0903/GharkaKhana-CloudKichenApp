import { useNavigate } from "react-router-dom";

export default function LearnMore() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen p-10 bg-gray-50">
            <h1 className="text-4xl font-bold mb-6 text-orange-500">
                Welcome to Ghar Ka Khana – Taste of Home, Wherever You Are
            </h1>

            <p className="text-lg mb-4">
                There’s something magical about the aroma of home-cooked meals – the comforting spices, the love in every bite, and the memories they carry. For kids away at college, professionals living in bustling cities, or anyone far from their hometown, these flavors aren’t just food; they’re a connection to family, tradition, and home.

                At Ghar Ka Khana, we bring the essence of home straight to your doorstep. Our cloud kitchen is dedicated to serving authentic, lovingly-prepared meals that remind you of family dinners, festive feasts, and the warmth of your mother’s or grandmother’s cooking.
            </p>
            <h1 className="text-4xl font-bold mb-6 text-orange-500">
                Why Choose Ghar Ka Khana?
            </h1>

            <ul className="list-disc ml-6 text-lg mb-6">
                <li>🍱 Verified home & cloud kitchens</li>
                <li>📦 Flexible meal packages</li>
                <li>💰 Affordable pricing</li>
                <li>🚀 Easy booking & fast delivery</li>
            </ul>

            <button
                onClick={() => navigate("/signin")}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
            >
                Get Started
            </button>
        </div>
    );
}
