import React from "react";
import HomePageVideo from "../../assets/HomePageVideo.mp4";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        src={HomePageVideo}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
      ></video>
    </div>
  );
};

export default Video;
