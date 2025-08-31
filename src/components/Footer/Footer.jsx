import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="bg-black px-10 pt-8 pb-4 w-full h-[25vw]">
      <div className="flex flex-col justify-between w-full h-full">
        <div className="flex w-full">
          <div className="w-1/2 flex gap-2">
            <div className="border-2 border-white rounded-4xl px-8 cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] ">
              <Link>
                <span className="font-[font2] uppercase text-[3.5vw] leading-[4vw]">
                  fb
                </span>
              </Link>
            </div>
            <div className="border-2 border-white rounded-4xl px-8 cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] ">
              <Link>
                <span className="font-[font2] uppercase text-[3.5vw] leading-[4vw]">
                  ig
                </span>
              </Link>
            </div>
            <div className="border-2 border-white rounded-4xl px-8 cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] ">
              <Link>
                <span className="font-[font2] uppercase text-[3.5vw] leading-[4vw]">
                  in
                </span>
              </Link>
            </div>
            <div className="border-2 border-white rounded-4xl px-8 cursor-pointer hover:text-[#d3fd50] hover:border-[#d3fd50] ">
              <Link>
                <span className="font-[font2] uppercase text-[3.5vw] leading-[4vw]">
                  be
                </span>
              </Link>
            </div>
          </div>
          <div className="w-1/2 flex justify-end">
            <div className="px-6 py-1 rounded-4xl border-2 broder-white inline-block hover:text-[#d3fd50] hover:border-[#d3fd50] cursor-pointer">
              <h1 className="uppercase text-[3vw] leading-[3vw]">contact ❤️</h1>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-between">
          <div className="flex gap-2 justify-center items-center">
            <span>🌐</span>
            <h1 className="uppercase text-[1rem] font-bold">
              MONTRELAL_
              {currentTime}
            </h1>
          </div>
          <div className="flex font-[font1] gap-8">
            <Link className="uppercase text-[.8rem] hover:text-[#d3fd50]">
              privacy policy
            </Link>
            <Link className="uppercase text-[.8rem] hover:text-[#d3fd50]">
              privacy notice
            </Link>
            <Link className="uppercase text-[.8rem] hover:text-[#d3fd50]">
              ethics report
            </Link>
            <Link className="uppercase text-[.8rem] hover:text-[#d3fd50]">
              consent options
            </Link>
          </div>
          <div className="flex"></div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
