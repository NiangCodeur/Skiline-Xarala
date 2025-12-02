import React from "react";
import TitleSection from "../components/Title";
import leftImage from "../assets/integrations.png"
import Button from "./Button";

export default function Integrations() {
  return (
    <div className="flex items-center justify-between container gap-3 my-20 ml-20">
        <img src={leftImage} className="w-110 ml-20" alt="" />
      <div className="w-1/2 ml-20">
        <TitleSection
        sousTitre="Discussions"
          titre="One-on-One"
          description="Teachers and teacher assistants can talk with students privately without leaving the Zoom environment."
        />
        <Button text="see more features"  className="text-amber-700 px-10 py-3 mt-20"/>
      </div>
    </div>
  );
}