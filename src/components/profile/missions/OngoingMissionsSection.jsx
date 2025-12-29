import SectionTitle from "../common/SectionTitle";
import MissionCard from "./MissionCard";

const OngoingMissionsSection = ({
  missions = [],
}) => {
  return (
    <div className="mt-6 px-4">

      <SectionTitle title="Ongoing Missions" />

      {/* Mission Grid */}
      <div className="mt-3 grid grid-cols-2 gap-4">
        {missions.map((mission, index) => (
          <MissionCard key={index} {...mission} />
        ))}
      </div>
    </div>
  );
};

export default OngoingMissionsSection;
