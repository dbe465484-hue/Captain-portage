interface StepProps {
  number: number;
  title: string;
  description: string | string[];
  isLast?: boolean;
}

export default function Step({ number, title, description, isLast = false }: StepProps) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-[#0065B3] text-white rounded-full flex items-center justify-center font-bold text-lg shrink-0">
          {number}
        </div>
        {!isLast && <div className="w-0.5 h-full bg-[#0065B3]/20 mt-3" />}
      </div>
      <div className={`pb-8 ${isLast ? "" : ""}`}>
        <h3 className="text-xl font-bold text-[#0A1A2E] mb-2 font-spartan">{title}</h3>
        {Array.isArray(description) ? (
          <ul className="space-y-2">
            {description.map((item, idx) => (
              <li key={idx} className="text-[#364557] flex items-start gap-2">
                <span className="text-[#7BC340] mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[#364557] leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}
