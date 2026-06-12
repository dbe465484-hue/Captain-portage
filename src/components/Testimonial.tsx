import { Quote } from "lucide-react";

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
}

export default function Testimonial({ quote, author, role }: TestimonialProps) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-[#F0F3F5] relative">
      <Quote className="w-10 h-10 text-[#7BC340] mb-4 opacity-50" />
      <p className="text-[#364557] text-lg leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-[#0065B3] rounded-full flex items-center justify-center text-white font-bold">
          {author[0]}
        </div>
        <div>
          <p className="font-semibold text-[#0A1A2E]">{author}</p>
          <p className="text-sm text-[#364557]">{role}</p>
        </div>
      </div>
    </div>
  );
}
