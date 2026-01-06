import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MissionsPage from "./pages/MissionPages.jsx";
import ConnectPage from "./pages/ConnecctPages.jsx";
import RewardsPage from "./pages/RewardPages.jsx";
import LeaderBoard from "./pages/LeaderBoard.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ChatPageRoom from "./pages/ChatPageRoom.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/missions" element={<MissionsPage />} />
      <Route path="/connect" element={<ConnectPage />} />
      <Route path="/rewards" element={<RewardsPage />} />
      <Route path="/leaderboard" element={<LeaderBoard />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/chat/:roomId" element={<ChatPageRoom   />} />

    </Routes>
  );
};

export default App;
