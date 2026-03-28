import { useParams } from "react-router-dom";
import cuisines from "../data/cuisines";
import { useState } from "react";

export default function Packages() {
  const { cuisine, sub } = useParams();
  const [fullImage, setFullImage] = useState(null);

  const subCuisine = cuisines
    .find(c => c.name === cuisine)
    ?.subCuisines.find(s => s.name === sub);

  if (!subCuisine) {
    return <h1 className="p-10 text-red-500">Packages not found</h1>;
  }

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">{sub} Packages</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subCuisine.kitchens.map((k, index) => (
          <div key={index} className="border rounded-xl shadow p-6">

            {/* KITCHEN IMAGE */}
            <img
              src={k.image}
              alt={k.name}
              className="h-48 w-full object-cover rounded-lg cursor-pointer"
              onClick={() => setFullImage(k.image)}
            />

            <h3 className="font-bold text-xl mt-4">{k.name}</h3>
            <p>📍 {k.location}</p>
            <p>💰 {k.price}</p>
            <p>📅 {k.days}</p>

            {/* MENU LIST
            <p className="mt-3 font-semibold">Menu:</p>
            <ul className="list-disc ml-6 mb-4">
              {k.menu.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul> */}

            {/* VIEW MENU BUTTON */}
            <button
              className="w-full border border-orange-500 text-orange-500 py-2 rounded-lg mb-3 hover:bg-orange-50"
              onClick={() => setFullImage(k.menuImage)}
            >
              View Menu
            </button>

            {/* BOOK BUTTON */}
            <button
              className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
              onClick={async () => {
                const bookingData = {
                  cuisine,
                  subCuisine: sub,
                  kitchenName: k.name,
                  location: k.location,
                  price: k.price,
                  days: k.days,
                };

                const res = await fetch("http://localhost:5000/api/bookings/book", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(bookingData),
                });

                const data = await res.json();
                alert(data.message);
              }}

            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {/* FULL SCREEN MODAL */}
      {fullImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setFullImage(null)}
        >
          <img
            src={fullImage}
            alt="Full View"
            className="max-w-full max-h-full rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
