import React from "react";
import TitleSection from "../components/Title";
import rightImage from "../assets/testimonials.png"
import Button from "./Button";

export default function Temoignage() {
  return (
    <div className="flex items-center justify-between container gap-3 my-20">
      <div className="w-1/2 ml-20">
        <TitleSection
         sousTitre=""
          titre="What They Say?"
          description="Skilline has got more than 100k positive ratings from our users around the world.
                       Some of the students and teachers were greatly helped by the Skilline.
                       Are you too? Please give your assessment"
        />
        <Button text="Write your assessment" className="mt-20"/>
        
      </div>
      
      <img src={rightImage} className="w-1/2  " alt="" />
    </div>
  );
}