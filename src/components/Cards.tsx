
import type { CardProps } from "../lib/types";

export default function Card({ title, content, icon,  iconBgColor}: CardProps) {
  return (
    <>
    <div className="shadow-lg rounded-xl p-6 flex flex-col items-center space-y-4">
      {/* <div className="w-20 h-20 flex items-center justify-center rounded-full text-4xl text-white bg-amber-700">
        {icon}
      </div> */}
      <div className={`${iconBgColor} w-16 h-16 text-white text-4xl rounded-full flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
    </>
  );
}
