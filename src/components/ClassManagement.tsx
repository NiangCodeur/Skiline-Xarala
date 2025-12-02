import React from "react";
import TitleSection from "../components/Title";
import rightImage from "../assets/gradebook.png"

export default function ClassManagement() {
  return (
    <div className="flex items-center justify-between container gap-3 my-20">
      <div className="w-1/2 ml-20">
        <TitleSection
        sousTitre="Class Management"
          titre="Tools for Educators"
          description="Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time."
        />
        
      </div>
      
      <img src={rightImage} className="w-1/2  " alt="" />
    </div>
  );
}