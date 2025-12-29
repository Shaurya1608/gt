import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MissionsPage from "./pages/MissionPages.jsx";
import ConnectPage from "./pages/ConnecctPages.jsx";
import RewardsPage from "./pages/RewardPages.jsx";
import LeaderBoard from "./pages/LeaderBoard.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/missions" element={<MissionsPage />} />
      <Route path="/connect" element={<ConnectPage />} />
      <Route path="/rewards" element={<RewardsPage />} />
      <Route path="/leaderboard" element={<LeaderBoard />} />
    </Routes>
  );
};

export default App;
