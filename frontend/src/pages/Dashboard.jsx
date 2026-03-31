import { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {

  const [scores, setScores] = useState([]);
  const [value, setValue] = useState("");

  const [charities, setCharities] = useState([]);
  const [selectedCharity, setSelectedCharity] = useState("");

  const [subscription, setSubscription] = useState("");
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchUserData = async () => {
    const res = await API.get("/user/me");

    setUser(res.data);
    setScores(res.data.scores || []);
    setSelectedCharity(res.data.charity || "");

    if (res.data.isSubscribed) {
      setSubscription(res.data.subscriptionType);
    }
  };

  const fetchCharities = async () => {
    const res = await API.get("/charity");
    setCharities(res.data);
  };

  const addScore = async () => {
    if (!subscription) {
      setMessage("⚠️ Subscribe first");
      return;
    }

    if (!value) {
      setMessage("⚠️ Enter score");
      return;
    }

    setLoading(true);

    const res = await API.post("/score/add", {
      value,
      date: new Date()
    });

    setScores(res.data);
    setValue("");
    setMessage("✅ Score added");
    setLoading(false);
  };

  const selectCharity = async () => {
    await API.post("/user/select-charity", {
      charityId: selectedCharity
    });

    setMessage("✅ Charity selected");
  };

  const subscribe = async (plan) => {
    const res = await API.post("/subscription/subscribe", { plan });

    setSubscription(plan);
    setMessage("✅ Active till " + new Date(res.data.expiry).toDateString());
  };

  useEffect(() => {
    fetchCharities();
    fetchUserData();
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white min-h-screen p-6">

      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER + STATS */}
        <div className="grid md:grid-cols-3 gap-4">

          <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow">
            <h2 className="text-xl font-bold">
              Welcome, {user?.name || "User"} 👋
            </h2>
            <p className="text-gray-400 text-sm">
              Let’s play and win today
            </p>
          </div>

          <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow text-center">
            <p className="text-gray-400 text-sm">Subscription</p>
            <p className={`text-lg font-semibold ${
              subscription ? "text-green-400" : "text-red-400"
            }`}>
              {subscription || "Inactive"}
            </p>
          </div>

          <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow text-center">
            <p className="text-gray-400 text-sm">Total Scores</p>
            <p className="text-lg font-semibold text-blue-400">
              {scores.length}
            </p>
          </div>

        </div>

        {/* MESSAGE */}
        {message && (
          <div className="bg-blue-600/20 border border-blue-500 text-blue-300 p-3 rounded-lg text-center">
            {message}
          </div>
        )}

        {/* CHARITY */}
        <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow">
          <h3 className="text-xl mb-4 font-semibold">Choose Charity</h3>

          <div className="grid md:grid-cols-3 gap-4">
            {charities.map((c) => (
              <div
                key={c._id}
                onClick={() => setSelectedCharity(c._id)}
                className={`rounded-xl overflow-hidden cursor-pointer transition hover:scale-105 ${
                  selectedCharity === c._id
                    ? "ring-2 ring-blue-500"
                    : ""
                }`}
              >
                {c.image && (
                  <img src={c.image} className="h-32 w-full object-cover" />
                )}

                <div className="p-3">
                  <h4 className="font-bold">{c.name}</h4>
                  <p className="text-sm text-gray-400">
                    {c.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={selectCharity}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg"
          >
            Save Selection
          </button>
        </div>

        {/* SCORE + HISTORY */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* ADD SCORE */}
          <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow">
            <h3 className="text-lg mb-3 font-semibold">Add Score</h3>

            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Enter score"
                disabled={!subscription}
                className="bg-gray-700 p-2 rounded w-full"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />

              <button
                onClick={addScore}
                className="bg-green-600 hover:bg-green-700 px-4 rounded"
              >
                {loading ? "..." : "Add"}
              </button>
            </div>
          </div>

          {/* SCORE LIST */}
          <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow">
            <h3 className="text-lg mb-3 font-semibold">Recent Scores</h3>

            {scores.length === 0 ? (
              <p className="text-gray-400">No scores yet</p>
            ) : (
              scores.map((s, i) => (
                <div key={i} className="bg-gray-700 p-3 mb-2 rounded flex justify-between">
                  <span>{s.value}</span>
                  <span className="text-gray-400 text-sm">
                    {new Date(s.date).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>

        </div>

        {/* SUBSCRIPTION */}
        <div className="bg-gray-800/60 backdrop-blur p-6 rounded-2xl shadow">
          <h3 className="text-lg mb-3 font-semibold">Subscription Plans</h3>

          <div className="flex gap-4">
            <button
              onClick={() => subscribe("monthly")}
              className="flex-1 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl"
            >
              Monthly
            </button>

            <button
              onClick={() => subscribe("yearly")}
              className="flex-1 bg-purple-800 hover:bg-purple-900 py-3 rounded-xl"
            >
              Yearly
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;