export default function PackageCard({ name, price }) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-pink-600 font-semibold mt-2">₹{price}</p>
      <button className="mt-3 bg-pink-600 text-white px-4 py-2 rounded">
        View Details
      </button>
    </div>
  );
}