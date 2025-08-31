import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-[2vw] pb-8 mt-[10vw]">
      <div className="border-3 h-22 flex items-center px-10 border-white rounded-full uppercase hover:text-[#d8ff6c] hover:border-[#d8ff6c]">
        <Link to="/projects" className="text-[6vw]">
          Projects
        </Link>
      </div>
      <div className="border-3 h-22 flex items-center px-10 border-white rounded-full uppercase hover:text-[#d8ff6c] hover:border-[#d8ff6c]">
        <Link to="/agence" className="text-[6vw] ">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
