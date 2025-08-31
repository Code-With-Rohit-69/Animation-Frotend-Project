import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-center">
      <div className="uppercase text-[9vw] leading-[8vw]">The spark</div>
      <div className="uppercase text-[9vw] leading-[8vw] flex items-center justify-center">
        Who
        <div className="w-[150px] h-[90px] rounded-[50px] overflow-hidden -mt-3 not-sm:w-[100px]">
          <Video />
        </div>
      </div>
      <div className="uppercase text-[9vw] leading-[8vw]">generates</div>
      <div className="uppercase text-[9vw] leading-[8vw]">there</div>
      <div className="uppercase text-[9vw] leading-[8vw]">creativity</div>
    </div>
  );
};

export default HomeHeroText;
