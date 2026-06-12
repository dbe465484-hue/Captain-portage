interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "white" | "light" | "dark" | "primary";
}

const backgroundStyles = {
  white: "bg-white",
  light: "bg-[#F0F3F5]",
  dark: "bg-[#0A1A2E] text-white",
  primary: "bg-[#0065B3] text-white",
};

export default function Section({
  children,
  className = "",
  id,
  background = "white",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${backgroundStyles[background]} ${className}`}
    >
      {children}
    </section>
  );
}
