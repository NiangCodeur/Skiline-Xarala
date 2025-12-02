import type { CardProps } from "../lib/types";

export default function Card({ title, content, icon }: CardProps) {
  return (
    <div className="flex p-6 items-center space-y-4 gap-5 mr-5">
      <div className="flex items-center justify-center rounded-full text-xl text-white bg-amber-700">
        {icon}
      </div>
      {/* <h3>{title}</h3> */}
      <p>{content}</p>
    </div>
  );
}