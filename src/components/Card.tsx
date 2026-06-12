import { LucideIcon } from "lucide-react";

interface CardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  className?: string;
}

export default function Card({ title, description, icon: Icon, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#F0F3F5] hover:border-[#0065B3]/20 ${className}`}
    >
      {Icon && (
        <div className="w-14 h-14 bg-[#0065B3]/10 rounded-xl flex items-center justify-center mb-5">
          <Icon className="w-7 h-7 text-[#0065B3]" />
        </div>
      )}
      <h3 className="text-xl font-bold text-[#0A1A2E] mb-3 font-spartan">{title}</h3>
      <p className="text-[#364557] leading-relaxed">{description}</p>
    </div>
  );
}
