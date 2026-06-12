// Icône MapPin personnalisée pour harmoniser le look avec Mail
import * as React from "react";

export function MapPinCustom(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.2}
      stroke="currentColor"
      className={props.className}
      {...props}
    >
      <circle cx="12" cy="10" r="3.2" stroke="currentColor" strokeWidth={2.2} />
      <path
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21c-4.5-5-7-8.2-7-11.1A7 7 0 0 1 19 9.9C19 12.8 16.5 16 12 21z"
      />
    </svg>
  );
}
