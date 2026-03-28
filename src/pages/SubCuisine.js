import { useParams, useNavigate } from "react-router-dom";
import cuisines from "../data/cuisines";

export default function SubCuisine() {
  const { cuisine } = useParams();
  const navigate = useNavigate();

  const selectedCuisine = cuisines.find(
    (c) => c.name.toLowerCase() === cuisine.toLowerCase()
  );

  if (!selectedCuisine) {
    return <h1 className="p-10 text-red-500">Cuisine not found</h1>;
  }

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">
        {selectedCuisine.name} Cuisine
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {selectedCuisine.subCuisines.map((sub) => (
          <div
            key={sub.name}
            onClick={() =>
              navigate(`/kitchens/${selectedCuisine.name}/${sub.name}`)
            }
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative">
              <img
                src={sub.image}
                alt={sub.name}
                className="h-52 w-full object-cover"
              />

              {/* OPEN BADGE */}
              <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                Open
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">
                {sub.name}
              </h3>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gray-100 text-sm px-3 py-1 rounded-full">
                  Indian
                </span>
                <span className="bg-gray-100 text-sm px-3 py-1 rounded-full">
                  Regional
                </span>
              </div>

              {/* INFO ROW */}
              <div className="flex items-center justify-between text-gray-600 text-sm">
                <div className="flex items-center gap-1">
                  ⭐ <span className="font-medium text-black">4.7</span>
                </div>

                <div className="flex items-center gap-1">
                  ⏱ 30–40 min
                </div>

                <div className="flex items-center gap-1">
                  📍 2.0 km
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
