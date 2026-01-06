import { useState } from "react";
import LeaderboardHeader from "../components/leaderBoard/LeaderboardHeader";
import LeaderboardTabs from "../components/leaderBoard/LeaderboardTabs";
import LeaderboardTopCards from "../components/leaderBoard/LeaderboardTopCards";
import LeaderboardList from "../components/leaderBoard/LeaderboardList";

const mockData = {
  monthly: [
    {
      id: 1,
      name: "John",
      level: 4,
      missions: 10,
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 2,
      name: "Lisa3",
      level: 2,
      missions: 8,
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 3,
      name: "Will",
      level: 3,
      missions: 7,
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 4,
      name: "Jack",
      level: 1,
      missions: 7,
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    {
      id: 5,
      name: "You",
      level: 8,
      missions: 8,
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ],
  weekly: [
    {
      id: 1,
      name: "John",
      missions: 4,
      level: 2,
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 2,
      name: "Will",
      missions: 3,
      level: 1,
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 3,
      name: "You",
      missions: 3,
      level: 1,
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ],
};

const LeaderboardPage = () => {
  const [mode, setMode] = useState("monthly");
  const players = mockData[mode] ?? [];
  const topThree = players.slice(0, 3);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Mobile container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl pb-28">
        <LeaderboardHeader balance={3440} />

        {/* Tabs + title */}
        <section className="mt-2 px-4 sm:px-6 lg:px-8">
          <LeaderboardTabs mode={mode} onChange={setMode} />
          <h1 className="mt-4 text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide">
            Top 10 Players
          </h1>
        </section>

        {/* Top 3 cards */}
        <section className="mt-4 w-full">
          <LeaderboardTopCards topThree={topThree} />
        </section>

        {/* Leaderboard list */}
        <section className="mt-6 rounded-t-[28px] bg-white pt-5 pb-6 text-black">
          <LeaderboardList players={players} />
        </section>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-linear-to-t from-white via-white to-transparent px-4 py-3">
        <div className="mx-auto max-w-97">
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#1a0025] to-[#2d0040] py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]">
            <span className="text-lg">🏆</span>
            <span>How to Rank Up</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
              3
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
