import { useState, useMemo } from "react";
import { Search, Filter, TrendingUp, Clock, Zap } from "lucide-react";

import MissionHeader from "../components/mission/MissionHeader";
import MissionStatsCard from "../components/mission/MissionStatsCard";
import MissionTaskCard from "../components/mission/MissionTaskCard";

// 📋 API-Ready mission data structure
const mockMissions = [
  {
    id: 1,
    title: "Get 8 kills in CS Mode",
    description: "Eliminate 8 enemies in Counter-Strike ranked mode",
    reward: 300,
    difficulty: "medium",
    category: "FPS",
    status: "pending",
    timeLeft: "22h 15m",
    participants: 1243,
    image: "https://i.pinimg.com/1200x/a3/7a/cf/a37acf7fd5581ae950fe92ebb9d262c0.jpg",
  },
  {
    id: 2,
    title: "Follow & Comment Challenge",
    description: "Follow Zebion_official on Instagram & comment on their latest post",
    reward: 150,
    difficulty: "easy",
    category: "Social",
    status: "pending",
    timeLeft: "18h 30m",
    participants: 5421,
    image: "https://i.pinimg.com/1200x/c7/03/cf/c703cf877011e20b1013097e407b940b.jpg",
  },
  {
    id: 3,
    title: "Score 1000 Points",
    description: "Reach 1000 score in Snake mode",
    reward: 200,
    difficulty: "medium",
    category: "Puzzle",
    status: "active",
    timeLeft: "5h 45m",
    participants: 892,
    image: "https://i.pinimg.com/1200x/a3/7a/cf/a37acf7fd5581ae950fe92ebb9d262c0.jpg",
  },
  {
    id: 4,
    title: "Battle Royale Victory",
    description: "Get a victory royale in BGMI",
    reward: 500,
    difficulty: "hard",
    category: "BR",
    status: "pending",
    timeLeft: "1d 12h",
    participants: 3124,
    image: "https://i.pinimg.com/1200x/e9/2b/6e/e92b6e07ccd713ab9e4df880dbf260b8.jpg",
  },
  {
    id: 5,
    title: "Tournament Participation",
    description: "Participate in weekly tournament and rank top 100",
    reward: 1000,
    difficulty: "hard",
    category: "Tournament",
    status: "pending",
    timeLeft: "3d 8h",
    participants: 2156,
    image: "https://i.pinimg.com/1200x/db/40/02/db40028b2be3ebecec7e5ad723c0bb5a.jpg",
  },
  {
    id: 6,
    title: "Achieve 25 Headshots",
    description: "Get 25 headshots in any FPS game",
    reward: 250,
    difficulty: "medium",
    category: "FPS",
    status: "active",
    timeLeft: "6h 20m",
    participants: 1876,
    image: "https://i.pinimg.com/1200x/a3/7a/cf/a37acf7fd5581ae950fe92ebb9d262c0.jpg",
  },
];

const DIFFICULTY_COLORS = {
  easy: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  hard: "bg-red-500/20 text-red-400 border-red-500/30",
};

const MissionsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Extract unique categories
  const categories = ["all", ...new Set(mockMissions.map((m) => m.category))];
  const difficulties = ["all", "easy", "medium", "hard"];

  // Filter missions based on search and filters
  const filteredMissions = useMemo(() => {
    return mockMissions.filter((mission) => {
      const matchesSearch =
        mission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mission.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty =
        selectedDifficulty === "all" || mission.difficulty === selectedDifficulty;
      const matchesCategory =
        selectedCategory === "all" || mission.category === selectedCategory;
      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [searchQuery, selectedDifficulty, selectedCategory]);

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl">
        <MissionHeader />

        <div className="mt-6">
          <MissionStatsCard />
        </div>

        {/* SEARCH BAR */}
        <div className="mt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4 sm:h-5 sm:w-5" />
            <input
              type="text"
              placeholder="Search missions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm placeholder-gray-500 text-white focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition"
            />
          </div>
        </div>

        {/* FILTERS */}
        <div className="mt-4 space-y-3 flex gap-10">
          {/* Difficulty Filter */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-yellow-400" />
              <label className="text-xs sm:text-sm font-semibold text-gray-300">Difficulty</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition ${
                    selectedDifficulty === diff
                      ? "bg-purple-500 text-white"
                      : "bg-white/5 border border-white/10 text-gray-400 hover:border-purple-500/50"
                  }`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Filter className="h-4 w-4 text-blue-400" />
              <label className="text-xs sm:text-sm font-semibold text-gray-300">Category</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-blue-500 text-white"
                      : "bg-white/5 border border-white/10 text-gray-400 hover:border-blue-500/50"
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="mt-6 flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-semibold text-gray-300 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
            Available Missions
          </h2>
          <span className="text-xs sm:text-sm text-gray-500">{filteredMissions.length} found</span>
        </div>

        {/* MISSIONS GRID */}
        {filteredMissions.length > 0 ? (
          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMissions.map((task) => (
              <MissionTaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 sm:h-14 sm:w-14 mx-auto text-gray-600 mb-3" />
            <p className="text-sm sm:text-base text-gray-400">No missions found</p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Try adjusting your filters or search term</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MissionsPage;
