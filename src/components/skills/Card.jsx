import React from "react";
import { useId } from "react";

function Card({ title, icon: Icon, color = "#000", size = 40 }) {
  const generatedId = useId();
  return (
    <div
      id={generatedId}
      className="flex flex-col items-center justify-center group w-28 h-32 p-4  transition-all duration-300 ease-in-out shadow-sm skill-cards rounded-2xl card-wrapper shadow-gray-400/50 bg-slate-900/30 backdrop-blur-sm hover:scale-105 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]"
    >
      <div className="flex flex-col items-center justify-center card-content rounded-xl">
        <Icon color={color} size={size} title={title} />
        <h4 className="mt-2 text-sm font-medium text-center">{title}</h4>
      </div>
    </div>
  );
}

export default Card;
