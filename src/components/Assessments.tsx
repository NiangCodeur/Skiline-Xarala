import React from "react";
import TitleSection from "../components/Title";
import leftImage from "../assets/true-false.png"

export default function Assessments() {
  return (
    <div className="flex items-center justify-between container gap-3">
        <img src={leftImage} className="w-120 ml-40" alt="" />
      <div className="w-1/2 ml-20">
        <TitleSection
        sousTitre="Quizzes"
          titre="Assessments, Tests"
          description="Easily launch live assignments, quizzes, and tests. Student results are automatically entered in the online gradebook.."
        />
        
      </div>
    </div>
  );
}