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
          px-4 pt-4 pb-24
          max-w-105
          sm:max-w-135
          md:max-w-180
          lg:max-w-240
          xl:max-w-300
        "
      >
        <MissionHeader />

        <div className="mt-4">
          <MissionStatsCard />
        </div>

        <div
          className="
            mt-6 grid gap-4
            md:grid-cols-2
            xl:grid-cols-3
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
