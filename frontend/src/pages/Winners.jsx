import { useEffect, useState } from "react";
import API from "../services/api";

const Winners = () => {
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWinners = async () => {
    try {
      setLoading(true);

      const res = await API.get("/draw");

      // 🔥 Safe flatten (handle empty winners array)
      const allWinners = res.data.flatMap(draw =>
        (draw.winners || []).map(w => ({
          ...w,
          drawDate: draw.createdAt
        }))
      );

      setWinners(allWinners);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWinners();
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-white">

      <div className="max-w-5xl mx-auto space-y-6">

        {/* HEADER */}
        <div className="bg-gray-800 p-5 rounded-xl shadow">
          <h1 className="text-xl font-bold">🏆 Winners</h1>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-gray-400">Loading...</p>
        )}

        {/* EMPTY STATE */}
        {!loading && winners.length === 0 && (
          <div className="bg-gray-800 p-10 rounded-xl text-center">
            <p className="text-4xl mb-3">😔</p>
            <p className="text-gray-400 text-lg">
              No winners in this draw yet
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Try again after next draw
            </p>
          </div>
        )}

        {/* LIST */}
        <div className="space-y-4">
          {winners.map((w, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded-xl shadow flex justify-between items-center"
            >

              {/* LEFT */}
              <div>
                <p className="font-semibold text-lg">
                  {w.userId?.name || "User"}
                </p>

                <p className="text-sm text-gray-400">
                  🎯 Match Count: {w.matchCount}
                </p>

                <p className="text-xs text-gray-500">
                  {new Date(w.drawDate).toLocaleDateString()}
                </p>
              </div>

              {/* RIGHT */}
              <div className="text-right">

                <p className="text-green-400 font-semibold text-lg">
                  ₹{w.prize}
                </p>

                <p className="text-sm text-gray-400">
                  Prize
                </p>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Winners;