import ServicesHeader from "./ServicesHeader";
import DesignServices from "./DesignServices";
import EngineeringSection from "./EngineeringSection";
import ProjectManagement from "./ProjectManagement";
import BringIdeasSection from "./BringIdeasSection";

const Services = () => {
  return (
    <div className="w-full">
      <ServicesHeader />
      <DesignServices />
      <EngineeringSection/>
      <ProjectManagement/>
      <BringIdeasSection/>
    </div>
  );
};

export default Services;
