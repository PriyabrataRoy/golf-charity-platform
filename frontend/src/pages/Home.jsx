import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 pt-36 pb-24 relative">

        {/* Glow Effect */}
        <div className="absolute w-72 h-72 bg-blue-600 opacity-20 blur-3xl rounded-full top-20"></div>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
          ⛳ Play. Win. <span className="text-blue-500">Give Back.</span>
        </h1>

        <p className="text-gray-400 max-w-2xl mb-10 text-lg md:text-xl">
          Join the ultimate golf charity platform where your game supports
          meaningful causes while giving you a chance to win exciting rewards.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl text-lg shadow-lg transition transform hover:scale-105"
          >
            Get Started 🚀
          </button>

          <button
            onClick={() => navigate("/register")}
            className="bg-gray-800 hover:bg-gray-700 px-8 py-3 rounded-xl text-lg border border-gray-600 transition transform hover:scale-105"
          >
            Create Account
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <h2 className="text-3xl font-semibold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gray-800/60 backdrop-blur p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-xl font-bold mb-2">Track Scores</h3>
            <p className="text-gray-400 text-sm">
              Submit and monitor your golf scores with ease and precision.
            </p>
          </div>

          <div className="bg-gray-800/60 backdrop-blur p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">💝</div>
            <h3 className="text-xl font-bold mb-2">Support Charity</h3>
            <p className="text-gray-400 text-sm">
              Every game contributes to real-world charitable causes.
            </p>
          </div>

          <div className="bg-gray-800/60 backdrop-blur p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">🏆</div>
            <h3 className="text-xl font-bold mb-2">Win Rewards</h3>
            <p className="text-gray-400 text-sm">
              Enter draws and win prizes based on your performance.
            </p>
          </div>

        </div>
      </div>

      {/* CTA */}
      <div className="text-center pb-20">

        <h3 className="text-2xl font-semibold mb-4">
          Ready to start winning?
        </h3>

        <p className="text-gray-400 mb-6">
          Join now and make every game count.
        </p>

        <button
          onClick={() => navigate("/register")}
          className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-xl text-lg transition transform hover:scale-105 shadow-lg"
        >
          Join Now 🎉
        </button>

      </div>

    </div>
  );
};

export default Home;