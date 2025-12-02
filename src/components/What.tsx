import React from "react";
import TitleSection from "./Title";
import type { TitleSectionProps } from "../lib/types";
import Button from "./Button";
import leftImage from "../assets/Rectangle 19.png"
import rightImage from "../assets/Rectangle 21.png"

const titre: TitleSectionProps = {
  titre: "What is",
  sousTitre:"Skilline?",
  description:
    "Skilline is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in one place.",
};

export default function What() {
  return (
    <>
    <div className="my-24 text-center px-4 space-y-12 container">
      <TitleSection 
      titre={titre.titre}
      sousTitre={titre.sousTitre}
        description={titre.description}
       />  
       </div>

      <div className="flex items-center justify-between gap-6 my-45">
        <div className="bg-[url(/images/placeholder.svg)] bg-center bg-no-repeat bg-cover w-full h-[300px] flex items-center justify-center flex-col gap-5">
        <img src={leftImage} alt="" className="w-130" />
        <div className="absolute flex flex-col gap-5 items-center justify-center">
          <h3 className="text-3xl font-bold text-white">FOR INSTRUCTORS</h3>
        <Button className="bg-transparent border-2 border-white" text="start a class today"/>
        </div>
        </div>
        <div className="bg-[url(/images/placeholder.svg)] bg-center bg-no-repeat bg-cover w-full h-[300px] flex items-center justify-center flex-col gap-5">
        <img src={rightImage} alt="" className="w-130" />
        <div className="absolute items-center justify-center gap-5 flex flex-col">
          <h3 className="text-3xl font-bold text-white">FOR INSTRUCTORS</h3>
        <Button className="bg-cyan-500 text-white " text="Commencer maintenant"/>
        </div>
        </div>
      </div>
    </>
  );
}