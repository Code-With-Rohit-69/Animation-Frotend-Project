import React from "react";

const ProjectCard = ({ image }) => {
  return (
    <div className="w-1/2 h-full relative cursor-pointer hover:rounded-[30px] overflow-hidden duration-300 projectDiv">
      <img
        src={image}
        className="w-full h-full object-cover projectImage"
        alt="project"
      />
      <div className="textDiv absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full px-9 leading-[4vw] hidden project-text">
        <h1 className="text-white font-[font1] text-[3vw] uppercase text-center whitespace-nowrap">
          see the project
        </h1>
      </div>
    </div>
  );
};

export default ProjectCard;
