
import type { TitleSectionProps, CardProps } from "../lib/types";
import TitleSection from "./Title";
import Card from "./Cards";
import { FiLayers } from "react-icons/fi";
import { BiCalendar, BiUserMinus } from "react-icons/bi";

const titre: TitleSectionProps = {
  titre: "All-In-One",
  sousTitre: "Cloud Software.",
  description:
    "Skilline is one powerful online software suite that combines all the tools needed to run a successful school or office.",
};

const Cards: CardProps[] = [
  {
    title: "Online Billing, Invoicing, & Contracts",
    content:
      "Simple and secure control of your organization’s financial and legal transactions. Send customized invoices and contracts",
    icon: <FiLayers className="w-8 h-8 text-white"/>,
     iconBgColor: "bg-blue-500",
  },
  {
    title: "Easy Scheduling & Attendance Tracking",
    content:
      "Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance",
    icon: <BiCalendar />,
    iconBgColor: "bg-orange-500",
  },
  {
    title: "Customer Tracking",
    content:
      "Automate and track emails to individuals or groups. Skilline’s built-in system helps organize your organization",
    icon: <BiUserMinus />,
    iconBgColor: "bg-cyan-500",
  },
];

export default function PremierSection() {
  return (
    <div className="my-24 text-center px-4 space-y-12">
      <TitleSection
        titre={titre.titre}
        sousTitre={titre.sousTitre}
        description={titre.description}
      />
      {/* -------------------- */}
      <div className="container grid grid-cols md:grid-cols-3 gap-6">
        {Cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            content={card.content}
            icon={card.icon}
            iconBgColor={card.iconBgColor}
          />
        ))}
      </div>
    </div>
  );
}