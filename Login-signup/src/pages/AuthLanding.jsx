// src/pages/AuthLanding.jsx
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const AuthLanding = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-black text-white flex justify-center"
    >
      <div className="w-full max-w-105 px-6 pt-16 pb-10 flex flex-col justify-between">

        {/* HERO TEXT */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h1 className="text-3xl font-semibold leading-snug">
            Welcome to
            <br />
            <span className="font-extrabold">Gamer Thred!!</span>
          </h1>

          {/* LOGO CARD */}
          <motion.div
            className="mt-20 flex justify-center"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <motion.div
              className="relative h-48 w-48"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* glow aura */}
              <motion.div
                className="absolute -inset-5 rounded-[28px] bg-purple-600/40 blur-2xl"
                animate={{ opacity: [0.3, 0.65, 0.3] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />

              {/* card */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="relative h-full w-full rounded-4xl overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.9)] bg-[#13021f]"
              >
                <motion.img
                  src="/logo/gamerthread-logo.png"
                  alt="Gamer Thred logo"
                  className="h-full w-full object-cover scale-105"
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* BOTTOM SHEET */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-10 rounded-3xl bg-[#f8ddb0] px-4 py-8 min-h-5 shadow-lg flex flex-col justify-between"
        >
          <div>
            {/* SIGN UP */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate("/auth/signup")}
              className="w-full rounded-full bg-linear-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 text-sm shadow-md cursor-pointer"
            >
              Sign Up
            </motion.button>

            {/* LOGIN */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate("/auth/login")}
              className="mt-3 w-full rounded-full bg-white text-gray-800 font-semibold py-3 text-sm shadow cursor-pointer"
            >
              Log In
            </motion.button>
          </div>

          {/* DIVIDER + GOOGLE */}
          <div className="mt-5">
            <div className="flex items-center justify-center gap-3 text-[11px] text-gray-600">
              <span className="flex-1 h-px bg-gray-400" />
              <span>Or</span>
              <span className="flex-1 h-px bg-gray-400" />
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-full bg-white text-gray-800 py-2 text-xs shadow cursor-pointer"
            >
              <span className="h-5 w-5 rounded-full bg-red-500" />
              <span>Sign up with Google</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AuthLanding;
