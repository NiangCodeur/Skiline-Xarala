import React from "react";
import TitleSection from "./Title";
import Button from "./Button";
import vcall from "../assets/vcall.png"
import { FiLayers } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import { MdPresentToAll } from "react-icons/md";
import type {CardProps, TitleSectionProps } from "../lib/types";
import Card2 from "./Cards2";

const titre: TitleSectionProps = {
  titre: "A designed for the classroom",
  sousTitre: "user interface",
  
};

const Cards: CardProps[] = [
  {
    title: "Online Billing, Invoicing, & Contracts",
    content:
      "Teachers don’t get lost in the grid view and have a dedicated Podium space.",
    icon: <FiLayers className="" />,
  },
  {
    title: "Online Billing, Invoicing, & Contracts",
    content:
      "Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance",
    icon: <MdPresentToAll />,
  },
  {
    title: "Online Billing, Invoicing, & Contracts",
    content:
      "Automate and track emails to individuals or groups. Skilline’s built-in system helps organize your organization",
    icon: <FaUser />,
  },
];

export default function UserInterface() {
  return (
    <section className="flex items-center justify-between container my-50 ml-20">
     <img src={vcall} className="w-1/2 h-[400px] object-cover" alt="" />
    <div className="flex items-center justify-between container gap-3 bg-transparent">
      <div className="w-1/2 ml-20">
        <TitleSection 
        titre={titre.titre}
        sousTitre={titre.sousTitre}
        />
        {/* -------------------- */}
              <div className="block ">
                {Cards.map((card, index) => (
                  <Card2
                    key={index}
                    title={card.title}
                    content={card.content}
                    icon={card.icon}
                  />
                ))}
              </div>
        <Button
          text="Learn More"
          className="bg-transparent border-b-2 py-2 rounded-none "
        />
      </div>
    </div>
    </section>
  );
}