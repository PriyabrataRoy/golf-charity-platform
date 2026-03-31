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

// ✅ FETCH USER
const fetchUserData = async () => {
try {
const res = await API.get("/user/me");

setUser(res.data);
setScores(res.data.scores || []);
setSelectedCharity(res.data.charity || "");

if (res.data.isSubscribed) {
setSubscription(res.data.subscriptionType);
}
} catch (err) {
alert("❌ Failed to load user data");
}
};

// ✅ FETCH CHARITIES
const fetchCharities = async () => {
try {
const res = await API.get("/charity");
setCharities(res.data);
} catch (err) {
alert("❌ Failed to load charities");
}
};

// ✅ ADD SCORE
const addScore = async () => {
if (!subscription) {
alert("⚠️ Please subscribe first before adding score");
return;
}

if (!value) {
alert("⚠️ Please enter a score first");
return;
}

try {
setLoading(true);

const res = await API.post("/score/add", {
value,
date: new Date()
});

setScores(res.data); // 🔥 THIS UPDATES UI
setValue("");
setMessage("✅ Score added successfully");

} catch (err) {
alert("❌ Failed to add score");
} finally {
setLoading(false);
}
};

// ✅ SELECT CHARITY
const selectCharity = async () => {
if (!selectedCharity) {
alert("⚠️ Please select a charity first");
return;
}

try {
await API.post("/user/select-charity", {
charityId: selectedCharity
});

alert("✅ Charity saved successfully");

} catch (err) {
alert("❌ Failed to save charity");
}
};

// ✅ SUBSCRIBE
const subscribe = async (plan) => {
try {
const res = await API.post("/subscription/subscribe", { plan });

setSubscription(plan);
alert("✅ Active till " + new Date(res.data.expiry).toDateString());

} catch (err) {
alert("❌ Subscription failed");
}
};

useEffect(() => {
fetchCharities();
fetchUserData();
}, []);

return (

<div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white min-h-screen p-6">

  <div className="max-w-7xl mx-auto space-y-8">

```
{/* HEADER */}
<div className="grid md:grid-cols-3 gap-4">

  <div className="bg-gray-800/60 p-6 rounded-2xl shadow">
    <h2 className="text-xl font-bold">
      Welcome, {user?.name || "User"} 👋
    </h2>
  </div>

  <div className="bg-gray-800/60 p-6 rounded-2xl shadow text-center">
    <p className="text-gray-400 text-sm">Subscription</p>
    <p className={`text-lg font-semibold ${
      subscription ? "text-green-400" : "text-red-400"
    }`}>
      {subscription || "Inactive"}
    </p>
  </div>

  <div className="bg-gray-800/60 p-6 rounded-2xl shadow text-center">
    <p className="text-gray-400 text-sm">Scores</p>
    <p className="text-lg font-semibold text-blue-400">
      {scores.length}
    </p>
  </div>

</div>

{/* CHARITY */}
<div className="bg-gray-800/60 p-6 rounded-2xl shadow">
  <h3 className="text-xl mb-4 font-semibold">Choose Charity</h3>

  <div className="grid md:grid-cols-3 gap-4">
    {charities.map((c) => (
      <div
        key={c._id}
        onClick={() => {
          setSelectedCharity(c._id);
          alert(`📌 Selected: ${c.name}`);
        }}
        className={`rounded-xl overflow-hidden cursor-pointer transition ${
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

{/* SCORE INPUT */}
<div className="bg-gray-800/60 p-6 rounded-2xl shadow">
  <h3 className="text-lg mb-3 font-semibold">Add Score</h3>

  <div className="flex gap-2">
    <input
      type="number"
      placeholder={
        subscription
          ? "Enter score"
          : "Subscribe to enter your score"
      }
      disabled={!subscription}
      className="bg-gray-700 p-2 rounded w-full"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />

    <button
      onClick={addScore}
      disabled={!subscription}
      className={`px-4 rounded ${
        subscription
          ? "bg-green-600 hover:bg-green-700"
          : "bg-gray-500 cursor-not-allowed"
      }`}
    >
      {loading ? "..." : "Add"}
    </button>
  </div>
</div>

{/* 🔥 SCORE LIST (NEW ADDED) */}
<div className="bg-gray-800/60 p-6 rounded-2xl shadow">
  <h3 className="text-lg mb-3 font-semibold">Recent Scores</h3>

  {scores.length === 0 ? (
    <p className="text-gray-400">No scores yet</p>
  ) : (
    scores.map((s, i) => (
      <div
        key={i}
        className="bg-gray-700 p-3 mb-2 rounded flex justify-between"
      >
        <span>{s.value}</span>
        <span className="text-gray-400 text-sm">
          {new Date(s.date).toLocaleDateString()}
        </span>
      </div>
    ))
  )}
</div>

{/* SUBSCRIPTION */}
<div className="bg-gray-800/60 p-6 rounded-2xl shadow">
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
```

  </div>
</div>
);
};

export default Dashboard;
