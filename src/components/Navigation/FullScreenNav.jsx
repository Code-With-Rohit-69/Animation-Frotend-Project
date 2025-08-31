import React, { useContext, useRef, useState } from "react";
import MenuProject1 from "../../assets/menu-projects-1.jpg";
import MenuProject2 from "../../assets/menu-projects-2.jpg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { NavbarContext } from "../../context/NavContext";
import { redirect } from "react-router-dom";

const FullScreenNav = () => {
  const fullNavLinkRef = useRef(null);
  const fullScreenRef = useRef(null);

  const { navOpen, setNavOpen } = useContext(NavbarContext);

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullScreenNav", {
      display: "block",
    })
      .to(".stairing", {
        delay: 0.1,
        height: "100%",
        stagger: {
          amount: -0.3,
        },
      })
      .to(".link", {
        opacity: 1,
        rotateX: 0,
        stagger: {
          amount: 0.2,
        },
      })
      .to(".navLink", {
        opacity: 1,
      });
  }

  function reverseGsapAnimation() {
    const tl = gsap.timeline();

    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.2,
      },
    })
      .to(".stairing", {
        delay: 0.5,
        height: 0,
        stagger: {
          amount: 0.1,
        },
      })
      .to(".navLink", {
        opacity: 0,
      });

    tl.to(".fullScreenNav", {
      display: "none",
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        gsapAnimation();
      } else {
        reverseGsapAnimation();
      }
    },
    [navOpen]
  );

  return (
    <div
      ref={fullScreenRef}
      id="fullScreenNav"
      className="w-full h-screen absolute z-50 overflow-hidden fullScreenNav"
    >
      <div className="h-screen w-full fixed">
        <div className="w-full h-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinkRef} className="relative">
        <div className="navLink flex w-full justify-between items-start">
          <div className="p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="90"
              height="40"
              viewBox="0 0 103 44"
            >
              <path
                fillRule="evenodd"
                fill="white"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
          </div>
          <div
            className="w-[8vw] h-[10vw] relative cursor-pointer cross-icon"
            onClick={() => setNavOpen(false)}
          >
            <div className="h-[12vw] w-[2px] bg-white -rotate-[40deg] origin-top cross absolute z-30"></div>
            <div className="h-[12vw] w-[2px] bg-white right-0 rotate-[40deg] origin-top cross absolute z-30"></div>
          </div>
        </div>
        <div className="py-[1rem] ">
          <div className="relative border-t-[1px] border-[#939393] cursor-pointer leading-[7.5vw] link origin-top">
            <h1 className="uppercase text-[8.5vw] tracking-tight bg-black w-full text-center select-none font-semibold font-[font2] pt-2">
              Projects
            </h1>
            <div className="move-link top-0 flex absolute items-center text-black bg-[#d3fd50] gap-[22vw] opacity-0 duration-300">
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="relative border-t-[1px] border-[#939393] cursor-pointer leading-[7.5vw] link origin-top">
            <h1 className="uppercase text-[8.5vw] tracking-tight bg-black w-full text-center select-none font-semibold font-[font2] pt-2">
              Agence
            </h1>
            <div className="move-link top-0 flex absolute items-center text-black bg-[#d3fd50] gap-[22vw] h-0 opacity-0 duration-300">
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="relative border-t-[1px] border-[#939393] cursor-pointer leading-[7.5vw] link origin-top">
            <h1 className="uppercase text-[8.5vw] tracking-tight bg-black w-full text-center select-none font-semibold font-[font2] pt-2">
              contact
            </h1>
            <div className="move-link top-0 flex absolute items-center text-black bg-[#d3fd50] gap-[22vw] h-0 opacity-0 duration-300">
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="relative border-t-[1px] border-b-[1px] border-[#939393] cursor-pointer leading-[7.5vw] link origin-top">
            <h1 className="uppercase text-[8.5vw] tracking-tight bg-black w-full text-center select-none font-semibold font-[font2] pt-2">
              blogs
            </h1>
            <div className="move-link top-0 flex absolute items-center text-black bg-[#d3fd50] gap-[22vw] h-0 opacity-0 duration-300">
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject1}
                  className="w-[15vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
                <h1 className="text-[5vw] uppercase whitespace-nowrap font-semibold">
                  Lorem ipsum dolor
                </h1>
                <img
                  src={MenuProject2}
                  className="w-[11vw] h-[5vw] rounded-[100px] object-cover ml-[2vw] mr-[2vw]"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
