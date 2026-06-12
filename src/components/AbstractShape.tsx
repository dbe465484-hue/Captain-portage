import React from "react";

type ShapeVariant = 1 | 2 | 3 | 4;

interface AbstractShapeProps {
  variant: ShapeVariant;
  className?: string;
}

/**
 * Decorative abstract blob shapes extracted from abstract shapes.svg.
 * Each variant renders a pair of organic blobs with brand-colored gradients.
 * Use with `position: absolute` behind character illustrations.
 */
export default function AbstractShape({ variant, className = "" }: AbstractShapeProps) {
  const uid = `shape-${variant}`;

  switch (variant) {
    case 1:
      return (
        <svg
          viewBox="100 100 100 100"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-g1`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(90.312,135.468,-139.16,92.773,115.628,19.308)">
              <stop offset="0" stopColor="#0065B3" />
              <stop offset="1" stopColor="#7BC340" />
            </linearGradient>
            <linearGradient id={`${uid}-g2`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-91.203,-91.203,79.559,-79.559,183.497,246.291)">
              <stop offset="0" stopColor="#7BC340" />
              <stop offset="1" stopColor="#0065B3" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${uid}-g1)`}
            opacity="0.6"
            d="m137.18 112.05c-2.87-0.89-5.8-1.79-8.81-1.78-5.62 0.02-10.9 3.33-14.22 7.87-3.32 4.54-4.86 10.17-5.38 15.77-0.47 5-0.17 10.17 1.69 14.85 1.85 4.68 5.38 8.82 10.04 10.71 3.17 1.28 6.72 1.49 9.75 3.07 4.89 2.54 7.44 8.05 11.7 11.54 4.43 3.64 10.76 4.83 16.21 3.04 5.95-1.94 10.45-7.09 12.9-12.84 2.45-5.76 3.09-12.11 3.33-18.36 0.28-7.45-0.26-15.65-5.35-21.1-3.68-3.94-9.08-5.69-14.23-7.29q-8.82-2.74-17.63-5.48z"
          />
          <path
            fill={`url(#${uid}-g2)`}
            opacity="0.45"
            d="m113.48 123.16c2.14-5.3 8.53-7.62 14.24-7.53 5.71 0.09 11.26 1.95 16.96 2.3 4.9 0.3 9.82-0.53 14.73-0.21 9.98 0.64 19.51 6.31 24.82 14.78 1.82 2.89 3.19 6.26 2.76 9.64-0.7 5.51-5.9 9.38-11.15 11.21-5.25 1.82-10.93 2.31-16 4.59-4.64 2.1-8.49 5.61-12.07 9.23-3.58 3.63-7.01 7.46-11.13 10.45-4.13 2.99-9.11 5.12-14.2 4.78-5.08-0.35-10.15-3.61-11.54-8.52-1.25-4.4 0.54-9.05 2.6-13.14 2.06-4.08 4.48-8.23 4.58-12.8 0.1-4.29-1.87-8.3-3.44-12.29-1.57-3.99-2.76-8.52-1.16-12.49z"
          />
        </svg>
      );

    case 2:
      return (
        <svg
          viewBox="10 100 100 100"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-g1`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-66.876,-87.323,86.176,-47.762,47.908,202.801)">
              <stop offset="0" stopColor="#7BC340" />
              <stop offset="1" stopColor="#0065B3" />
            </linearGradient>
            <linearGradient id={`${uid}-g2`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(72.816,72.816,-70.042,70.042,59.233,71.88)">
              <stop offset="0" stopColor="#0065B3" />
              <stop offset="1" stopColor="#7BC340" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${uid}-g1)`}
            opacity="0.6"
            d="m58.99 171.34c3.01 1.71 6.07 3.45 9.34 4.34 6.1 1.66 12.26 0.05 16.43-3.33 4.16-3.38 6.54-8.35 7.82-13.58 1.14-4.68 1.45-9.75 0.03-14.81-1.42-5.06-4.73-10.1-9.56-13.31-3.27-2.18-7.1-3.44-10.19-5.86-4.99-3.91-7.07-9.98-11.25-14.62-4.36-4.83-11.08-7.86-17.22-7.76-6.69 0.1-12.23 3.71-15.61 8.52-3.38 4.81-4.88 10.74-5.92 16.69-1.24 7.09-1.69 15.15 3.15 21.91 3.5 4.9 9.14 8.2 14.53 11.28q9.23 5.26 18.45 10.53z"
          />
          <path
            fill={`url(#${uid}-g2)`}
            opacity="0.45"
            d="m34.74 125.81c2.23-3.1 3.17-6.92 4.64-10.45 1.47-3.53 3.81-7.06 7.45-8.23 3.63-1.17 7.61 0.36 10.75 2.53 3.13 2.18 5.79 5.01 9.07 6.97 3.61 2.16 7.79 3.15 11.88 4.14 4.1 0.99 8.26 2.04 11.81 4.32 3.55 2.27 6.42 6 6.57 10.21 0.16 4.82-3.19 9.07-6.94 12.11-3.75 3.03-8.1 5.39-11.29 9.01-3.26 3.7-5.04 8.43-7.38 12.77-2.35 4.33-5.65 8.58-10.38 9.98-2.99 0.89-6.24 0.52-9.19-0.5-2.96-1.01-5.66-2.62-8.32-4.25-4.58-2.81-9.15-5.71-13.06-9.4-3.91-3.68-7.16-8.22-8.56-13.4-1.41-5.19-0.78-11.06 2.39-15.4 2.93-4 7.67-6.38 10.56-10.41z"
          />
        </svg>
      );

    case 3:
      return (
        <svg
          viewBox="100 0 100 110"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-g1`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(47.601,47.601,-34.191,34.191,118.771,-18.577)">
              <stop offset="0" stopColor="#0065B3" />
              <stop offset="1" stopColor="#0A1A2E" />
            </linearGradient>
            <linearGradient id={`${uid}-g2`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(63.183,63.183,-52.202,52.202,138.187,-2.061)">
              <stop offset="0" stopColor="#0A1A2E" />
              <stop offset="1" stopColor="#0065B3" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${uid}-g1)`}
            opacity="0.6"
            d="m159.57 89.3c-4.57 3.42-11.24 2.1-16.08-0.94-4.83-3.03-8.62-7.5-13.31-10.75-4.04-2.8-8.68-4.64-12.71-7.45-8.2-5.72-13.41-15.51-13.57-25.51-0.06-3.41 0.51-7 2.63-9.67 3.45-4.36 9.91-4.97 15.35-3.81 5.43 1.15 10.54 3.69 16.06 4.35 5.06 0.61 10.17-0.39 15.11-1.63 4.94-1.25 9.85-2.75 14.93-3.17 5.08-0.42 10.45 0.34 14.62 3.27 4.17 2.92 6.81 8.34 5.46 13.26-1.21 4.41-5.15 7.47-9.03 9.89-3.88 2.43-8.1 4.71-10.56 8.58-2.3 3.61-2.7 8.07-3.42 12.29-0.72 4.23-2.04 8.72-5.48 11.29z"
          />
          <path
            fill={`url(#${uid}-g2)`}
            opacity="0.45"
            d="m157.76 27.95c3 0.23 6.05 0.47 8.84 1.59 5.22 2.08 8.92 7.11 10.33 12.55 1.41 5.44 0.76 11.24-0.81 16.64-1.4 4.83-3.59 9.52-7.04 13.19-3.44 3.66-8.25 6.22-13.28 6.25-3.41 0.02-6.8-1.08-10.2-0.74-5.48 0.57-9.88 4.75-15.12 6.43-5.47 1.75-11.79 0.53-16.2-3.14-4.81-4-7.1-10.44-7.26-16.7-0.15-6.25 1.59-12.4 3.67-18.29 2.48-7.03 6-14.46 12.74-17.65 4.88-2.31 10.54-1.95 15.92-1.54q9.2 0.71 18.41 1.41z"
          />
        </svg>
      );

    case 4:
      return (
        <svg
          viewBox="0 0 110 100"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-g1`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-87.652,-87.652,70.949,-70.949,53.596,106.424)">
              <stop offset="0" stopColor="#7BC340" />
              <stop offset="1" stopColor="#0065B3" />
            </linearGradient>
            <linearGradient id={`${uid}-g2`} x2="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(64.737,64.737,-56.652,56.652,53.275,-6.832)">
              <stop offset="0" stopColor="#0065B3" />
              <stop offset="1" stopColor="#7BC340" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${uid}-g1)`}
            opacity="0.6"
            d="m81.27 24.82c-4.22-0.2-8.37 1.04-12.42 2.26q-15.22 4.59-30.44 9.18c-3.98 1.2-8.04 2.44-11.43 4.86-4.67 3.34-7.69 8.89-7.95 14.63-0.26 5.74 2.24 11.54 6.59 15.29 5.04 4.34 11.87 5.73 18.17 7.85 5.74 1.94 11.29 4.62 17.29 5.46 5.99 0.83 12.79-0.6 16.42-5.45 2.92-3.9 3.21-9.11 3.2-13.98-0.02-4.87-0.16-10 2.11-14.3 1.54-2.92 4.06-5.17 6.2-7.68 2.15-2.5 4.02-5.56 3.83-8.85-0.15-2.71-1.75-5.21-3.94-6.81-2.19-1.6-4.92-2.34-7.63-2.46z"
          />
          <path
            fill={`url(#${uid}-g2)`}
            opacity="0.45"
            d="m33.5 84.51c4.21-0.37 8.16-2.14 12.01-3.88q14.49-6.55 28.97-13.09c3.79-1.72 7.66-3.48 10.7-6.32 4.19-3.93 6.45-9.83 5.96-15.55-0.5-5.72-3.74-11.15-8.54-14.29-5.57-3.64-12.53-4.12-19.05-5.41-5.94-1.17-11.79-3.09-17.85-3.13-6.05-0.04-12.6 2.27-15.56 7.56-2.38 4.24-1.99 9.45-1.34 14.28 0.66 4.82 1.47 9.88-0.22 14.45-1.14 3.09-3.34 5.66-5.14 8.42-1.79 2.77-3.25 6.04-2.63 9.28 0.51 2.66 2.42 4.94 4.8 6.24 2.38 1.29 5.19 1.67 7.89 1.44z"
          />
        </svg>
      );
  }
}
