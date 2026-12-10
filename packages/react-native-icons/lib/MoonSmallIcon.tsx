import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './types';
const SvgMoonSmallIcon = ({ color = 'currentColor', ...props }: IconProps) => (
  <Svg width={20} height={20} fill="none" viewBox="0 0 20 20" {...props}>
    <Path
      fill={color}
      d="M10.08 18q-1.68 0-3.15-.64a8.2 8.2 0 0 1-2.56-1.73 8.2 8.2 0 0 1-1.73-2.56A7.8 7.8 0 0 1 2 9.92Q2 7 3.86 4.77T8.6 2a8.1 8.1 0 0 0 .22 3.87 7.9 7.9 0 0 0 2 3.31 7.9 7.9 0 0 0 3.31 2 8.1 8.1 0 0 0 3.87.22q-.52 2.88-2.76 4.74T10.08 18"
    />
  </Svg>
);
export default SvgMoonSmallIcon;
