import cuisines from "../data/cuisines";
import { useNavigate } from "react-router-dom";


export default function CuisineList() {
  const navigate = useNavigate();

  if (!cuisines || cuisines.length === 0) {
    return <h1 className="p-10 text-red-500">No cuisines found</h1>;
  }

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Available Cuisines</h2>

      <div className="grid grid-cols-4 gap-6">
        {cuisines.map((c) => (
          <div
            key={c.name}
            onClick={() => navigate(`/kitchens/${c.name}`)}
            className="cursor-pointer border rounded shadow hover:scale-105 transition"
          >
            <img
              src={c.image}
              alt={c.name}
              className="h-40 w-full object-cover"
            />
            <h3 className="text-center font-bold p-4">{c.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
