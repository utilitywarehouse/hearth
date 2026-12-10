import { forwardRef } from 'react';
import { IconProps } from './types';
export const HistorySmallIcon = forwardRef<SVGSVGElement, IconProps>(
  ({ color = 'currentColor', title, titleId, ...props }, ref) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        fill="none"
        viewBox="0 0 20 20"
        aria-hidden={!title}
        focusable="false"
        role="img"
        ref={ref}
        aria-labelledby={titleId}
        {...props}
      >
        {title ? <title id={titleId}>{title}</title> : null}
        <path
          fill={color}
          d="M10 18q-3.067 0-5.344-2.033-2.279-2.034-2.612-5.078h1.823q.31 2.31 2.055 3.822Q7.666 16.223 10 16.222q2.6 0 4.411-1.81Q16.221 12.6 16.222 10t-1.81-4.411T10 3.778a6 6 0 0 0-2.867.71A6.6 6.6 0 0 0 4.89 6.445h2.444v1.778H2V2.89h1.778v2.089a7.76 7.76 0 0 1 2.766-2.2A7.9 7.9 0 0 1 10 2a7.7 7.7 0 0 1 3.122.633q1.455.634 2.534 1.711a8.1 8.1 0 0 1 1.71 2.534A7.7 7.7 0 0 1 18 10a7.7 7.7 0 0 1-.633 3.122 8.1 8.1 0 0 1-1.711 2.534 8.1 8.1 0 0 1-2.534 1.71A7.7 7.7 0 0 1 10 18m2.489-4.267L9.11 10.356v-4.8h1.778v4.088l2.844 2.845z"
        />
      </svg>
    );
  }
);
HistorySmallIcon.displayName = 'HistorySmallIcon';
