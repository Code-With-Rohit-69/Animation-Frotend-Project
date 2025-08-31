import React from "react";
import Project1 from "../assets/projects/project1.jpg";
import Project2 from "../assets/projects/project2.jpg";
import Project3 from "../assets/projects/project3.jpg";
import Project4 from "../assets/projects/project4.jpg";
import Project5 from "../assets/projects/project5.jpg";
import Project6 from "../assets/projects/project6.jpg";
import Project7 from "../assets/projects/project7.jpg";
import Project8 from "../assets/projects/project8.jpg";
import ProjectCard from "../components/projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import Footer from "../components/Footer/Footer";

const projects = [
  Project1,
  Project2,
  Project3,
  Project4,
  Project5,
  Project6,
  Project7,
  Project8,
  Project1,
  Project2,
  Project3,
  Project4,
  Project5,
  Project6,
  Project7,
  Project8,
];

const Projects = () => {
  const projectPairs = [];
  for (let i = 0; i < projects.length; i += 2) {
    projectPairs.push(projects.slice(i, i + 2));
  }

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(".hero-div", {
      height: "10px",
      stagger: {
        amount: 0.3,
      },
      scrollTrigger: {
        trigger: ".hero",
        start: "top 100%",
        end: "top -180%",
        scrub: true,
      },
    });
  });

  return (
    <>
      <div className="text-black p-4">
        <div className="pt-[45vh]">
          <h1 className="uppercase text-[15vw] font-[font2]">projects</h1>
        </div>
        <div className="-mt-20 hero">
          {projectPairs.map((pair, index) => (
            <div
              key={index}
              className="hero-div w-full h-[400px] mb-4 flex gap-4"
            >
              {pair.map((image, idx) => (
                <ProjectCard key={idx} image={image} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Projects;
