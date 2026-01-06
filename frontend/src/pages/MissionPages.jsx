import MissionHeader from "../components/mission/MissionHeader";
import MissionStatsCard from "../components/mission/MissionStatsCard";
import MissionTaskCard from "../components/mission/MissionTaskCard";

const MissionsPage = ({ missions = [
   {
    id: 1,
    title: "Get 8 kills in CS Mode",
    reward: 10,
    status: "pending",
  },
  {
    id: 2,
    title:
      "Follow Zebion_official on Instagram & comment on their post",
    reward: 20,
    status: "pending",
  },

] }) => {

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div
        className="
          w-full mx-auto
          px-4 sm:px-6 lg:px-8 pt-4 pb-24
          max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl
        "
      >
        <MissionHeader />

        <div className="mt-4">
          <MissionStatsCard />
        </div>

        <div
          className="
            mt-6 grid gap-4
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
          "
        >
          {missions.map(task => (
            <MissionTaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MissionsPage;
