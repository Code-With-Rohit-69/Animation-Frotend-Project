import React from "react";
import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";

const Home = () => {
  return (
    <div className="">
      <div className="h-full w-screen fixed">
        <Video />
      </div>
      <p className="text-white absolute bottom-[10rem] right-[5rem] w-[200px] z-5 leading-[15px] text-[14px]">
        K72 is an agency that thinks through every action to nurture the brand.
        Tomorrow, in 5 months, and in 5 years. We seek the friction that creates
        the spark to generate emotion. To ensure an honest relationship, we are
        unfiltered, we say what needs to be said, we do what needs to be done.
      </p>
      <div className="min-h-screen w-screen relative  flex flex-col justify-between overflow-hidden">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
