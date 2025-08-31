import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Agence = () => {
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const images = import.meta.glob("../assets/image*.jpg", { eager: true });
  const imageArray = Object.values(images).map((img) => img.default);
  let length = imageArray.length;

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 20%",
        end: "top -180%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const imageIndex = Math.min(
            Math.floor(self.progress * length),
            length - 1
          );

          if (imageRef.current) {
            imageRef.current.src = imageArray[imageIndex];
          }
        },
      },
    });
  });

  return (
    <div className="parent">
      <div id="page1" className="py-1">
        <div
          ref={imageDivRef}
          className="w-[15vw] h-[20vw] absolute rounded-3xl left-[30vw] -z-10 overflow-hidden "
        >
          <img
            src={imageArray[0]}
            alt={`Images`}
            clbassName="object-cover h-full"
            ref={imageRef}
          />
        </div>
        <div className="relative font-[font1]">
          <div className="mt-[55vh]">
            <h1 className="text-[19vw] text-center uppercase leading-[17vw] text-black">
              Soixan7e Douze
            </h1>
          </div>
          <div className="pl-[50%]  agence-para-div">
            <p className="text-[3.3vw] tracking-wider  text-black">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité
              nourrit notre créativité. On reste humbles et on dit non aux gros
              egos, même le vôtre. Une marque est vivlante. Elle a des valeusrs,
              une personnalité, une histoire. Si on oublie ça, on peut faire de
              bons chiffres à court terme, mais on la tue à long terme. C’est
              pour ça qu’on s’engage à donner de la perspective, pour bâtir de
              marques influentes.
            </p>
          </div>
        </div>
        <div className="flex justify-between pl-[10rem] pr-[10rem] pt-[20vw] text-[1.2rem]  text-black">
          <p className="w-[20vw]">
            Nos projets_ naissent dans l’humilité, grandissent dans la curiosité
            et vivent grâce à la créativité sous toutes ses formes.
          </p>
          <p className="w-[20vw]">
            Notre création_ bouillonne dans un environnement où le talent a le
            goût d’exploser. Où on se sent libre d’être la meilleure version de
            soi-même.
          </p>
          <p className="w-[20vw]">
            Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage
            participe à bâtir une agence dont on est fiers.
          </p>
        </div>
      </div>
      <div className="section2 h-screen relative mt-[30vw]"></div>
    </div>
  );
};

export default Agence;
