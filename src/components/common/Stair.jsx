import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stair = (props) => {
  const currentPath = useLocation().pathname;

  const stairParentRef = useRef(null);
  const pageRef = useRef(null);

  useGSAP(
    function () {
      const tl = gsap.timeline();

      tl.to(stairParentRef.current, {
        display: "block",
      })
        .from(".stair", {
          height: 0,
          stagger: {
            amount: -0.3,
          },
        })
        .to(".stair", {
          y: "100%",
          stagger: {
            amount: -0.3,
          },
        })
        .to(stairParentRef.current, {
          display: "none",
        })
        .to(".stair", {
          y: "0",
        });

      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1.5,
        scale: 1.2,
      });
    },
    [currentPath]
  );

  return (
    <div className="">
      <div ref={stairParentRef} className="w-full h-screen fixed top-0 z-10">
        <div className="w-full h-full flex">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>
        {props.children}
      </div>
    </div>
  );
};

export default Stair;
