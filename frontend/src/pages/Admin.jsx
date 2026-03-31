import { useEffect, useState } from "react";
import API from "../services/api";

const Admin = () => {
  const [winners, setWinners] = useState([]);
  const [users, setUsers] = useState([]);
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    image: ""
  });

  const [editId, setEditId] = useState(null);

  // ---------------- FETCH ----------------
  const fetchWinners = async () => {
    const res = await API.get("/winner");
    setWinners(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get("/user/all");
    setUsers(res.data);
  };

  const fetchCharities = async () => {
    const res = await API.get("/charity");
    setCharities(res.data);
  };

  // ---------------- ACTIONS ----------------
  const runDraw = async () => {
    setLoading(true);
    await API.post("/draw/run");
    fetchWinners();
    setLoading(false);
  };

  const verify = async (id, status) => {
    await API.post("/winner/verify", { winnerId: id, status });
    fetchWinners();
  };

  const pay = async (id) => {
    await API.post("/winner/pay", { winnerId: id });
    fetchWinners();
  };

  // ---------------- CHARITY ----------------
  const addCharity = async () => {
    if (!form.name || !form.description || !form.image) {
      alert("Fill all fields");
      return;
    }

    await API.post("/charity", form);

    setForm({ name: "", description: "", image: "" });
    fetchCharities();
  };

  const updateCharity = async () => {
    if (!editId) return;

    await API.put(`/charity/${editId}`, form);

    setForm({ name: "", description: "", image: "" });
    setEditId(null);

    fetchCharities();
  };

  const deleteCharity = async (id) => {
    await API.delete(`/charity/${id}`);
    fetchCharities();
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    fetchWinners();
    fetchUsers();
    fetchCharities();
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen p-6 text-white">

      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">⚙️ Admin Dashboard</h1>

          <button
            onClick={runDraw}
            className="bg-red-600 px-6 py-2 rounded-xl"
          >
            {loading ? "Running..." : "Run Draw"}
          </button>
        </div>

        {/* USERS WITH CHARITY */}
        <div className="bg-gray-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-4">👥 Users</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {users.map((u) => (
              <div key={u._id} className="bg-gray-700 p-4 rounded-xl flex justify-between">

                {/* LEFT */}
                <div>
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-sm text-gray-400">{u.email}</p>

                  {/* 🔥 SHOW CHARITY */}
                  <p className="text-sm mt-2">
                    🎗 Charity:{" "}
                    <span className="text-blue-400">
                      {u.charity?.name || "Not Selected"}
                    </span>
                  </p>
                </div>

                {/* RIGHT */}
                <div className="text-right">
                  <p className={u.isSubscribed ? "text-green-400" : "text-red-400"}>
                    {u.isSubscribed ? "Subscribed" : "Not Subscribed"}
                  </p>

                  <p className="text-sm text-gray-400">
                    Scores: {u.scores?.length || 0}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* CHARITY CRUD */}
        <div className="bg-gray-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-4">🏥 Manage Charities</h2>

          <input
            placeholder="Name"
            className="bg-gray-700 p-2 mb-2 w-full rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Description"
            className="bg-gray-700 p-2 mb-2 w-full rounded"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
            placeholder="Image URL"
            className="bg-gray-700 p-2 mb-2 w-full rounded"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <button
            onClick={editId ? updateCharity : addCharity}
            className="bg-green-600 px-4 py-2 rounded mb-4"
          >
            {editId ? "Update Charity" : "Add Charity"}
          </button>

          <div className="space-y-3">
            {charities.map((c) => (
              <div key={c._id} className="bg-gray-700 p-3 rounded flex justify-between">

                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-gray-400">{c.description}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setForm({
                        name: c.name,
                        description: c.description,
                        image: c.image
                      });
                      setEditId(c._id);
                    }}
                    className="bg-blue-600 px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCharity(c._id)}
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* WINNERS */}
        <div className="bg-gray-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-4">🏆 Winners</h2>

          {winners.map((w) => (
            <div key={w._id} className="bg-gray-700 p-3 mb-2 rounded">

              <p>{w.userId?.name}</p>
              <p>Match: {w.matchCount}</p>

              {w.proof && (
                <a href={w.proof} target="_blank" className="text-blue-400">
                  View Proof
                </a>
              )}

              <p>Status: {w.status}</p>
              <p>Payment: {w.paymentStatus}</p>

              <div className="mt-2 space-x-2">
                <button onClick={() => verify(w._id, "approved")} className="bg-green-600 px-2">Approve</button>
                <button onClick={() => verify(w._id, "rejected")} className="bg-yellow-500 px-2">Reject</button>
                <button onClick={() => pay(w._id)} className="bg-blue-600 px-2">Paid</button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Admin;