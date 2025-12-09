import type { CardProps } from "../lib/types";

export default function Card({  content, icon, iconBgColor }: CardProps) {
  return (
    <div className="flex p-6 items-center space-y-4 gap-2 mr-5">
      <div className={`${iconBgColor} w-10 h-10 text-white text-4xl rounded-full flex items-center justify-center mb-6`}>
        {icon}
      </div>
      {/* <h3>{title}</h3>  */}
      <p>{content}</p>
    </div>
  );
}