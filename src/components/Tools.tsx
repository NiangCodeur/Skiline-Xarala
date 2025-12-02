import React from "react";
import TitleSection from "../components/Title";
import rightImage from "../assets/girl-with-books.png"

export default function Tools() {
  return (
    <div className="flex items-center justify-between container gap-3 my-20">
      <div className="w-1/2 ml-20">
        <TitleSection
        sousTitre=" Tools"
          titre="For Teachers And Learners"
          description="Class has a dynamic set of teaching tools built to be deployed and used during class. Teachers can handout assignments in real-time for students to complete and submit."
        />
        
      </div>
      
      <img src={rightImage} className="w-1/2  " alt="" />
    </div>
  );
}