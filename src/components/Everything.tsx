import React from "react";
import TitleSection from "../components/Title";
import Button from "../components/Button";
import rightImage from "../assets/teacher-explaining.png"

export default function Everything() {
  return (
    // <div className="container block md:flex items-center justify-between gap-3">
      <div className="container flex items-center justify-between gap-3">
      <div className="">
        <TitleSection
          titre="Everything you can do in a physical classroom"
          sousTitre=" you can do with Skilline"
          description="Skilline’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system."
        />
        <Button
          text="Learn More"
          className="bg-transparent border-b-2 py-2 rounded-none "
        />
      </div>
      <img src={rightImage} className="w-110 object-cover" alt="" />
    </div>
  );
}