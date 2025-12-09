
import React from "react";
import TitleSection from "./Title";
import Button from "./Button";
import vcall from "../assets/vcall.png";
import { FiGrid } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import { MdPresentToAll } from "react-icons/md";
import type { CardProps2, TitleSectionProps } from "../lib/types";
import Card2 from "./Cards2";

const titre: TitleSectionProps = {
  titre: "A designed for the classroom",
  sousTitre: "user interface",
};

const cardsData: CardProps2[] = [
  {
    content:
      "Teachers don't get lost in the grid view and have a dedicated Podium space.",
    icon: <FiGrid className="w-5 h-5 text-white" />,
    iconBgColor: "bg-blue-500",
  },
  {
    content:
      "TA's and presenters can be moved to the front of the class.",
    icon: <MdPresentToAll className="w-5 h-5 text-white " />,
    iconBgColor: "bg-orange-500",
  },
  {
    content:
      "Teachers can easily see all students and class data at one time.",
    icon: <FaUser className="w-5 h-5 text-white" />,
    iconBgColor: "bg-blue-500",
  },
];

export default function UserInterface() {
  return (
    <section className="container mx-auto my-20 px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <img 
            src={vcall} 
            className="w-full h-auto object-contain rounded-lg" 
            alt="Video call interface" 
          />
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 space-y-10  ">
          <TitleSection 
            titre={titre.titre}
            sousTitre={titre.sousTitre}
          />
          
          {/* Cards List */}
          <div className="flex items-center justify-center flex-col">
            {cardsData.map((card, index) => (
              <Card2
                key={index}
                content={card.content}
                icon={card.icon}
                iconBgColor={card.iconBgColor}
              />
            ))}
          </div>

          <Button
            text="Learn More"
            className="bg-transparent border-b-2 border-orange-500 text-orange-500 py-2 px-0 rounded-none hover:border-orange-600"
          />
        </div>
      </div>
    </section>
  );
}