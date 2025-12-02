import React from "react";
import TitleSection from "../components/Title";
import leftImage from "../assets/discussion.png"
import Button from "./Button";

export default function Discussions() {
  return (
    <div className="flex items-center justify-between container gap-3 my-20 ml-20">
        <img src={leftImage} className="w-120 ml-20" alt="" />
      <div className="w-1/2 ml-20">
        <TitleSection
        sousTitre="integrations"
          titre="200+ educational tools and platform"
          description="Teachers and teacher assistants can talk with students privately without leaving the Zoom environment."
        />
        <Button text="see all integrations"  className="text-amber-700 px-10 py-3 mt-20"/>
      </div>
    </div>
  );
}