import type { Icon } from "iconsax-reactjs";

const BankSaderat: Icon = ({
  size = 24,
  color: _color,
  variant: _variant,
  width,
  height,
  ref,
  ...rest
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 -2.421 24 28.841"
    aria-hidden="true"
    ref={ref}
    width={width ?? size}
    height={height ?? size}
    {...rest}>
    <g>
      <path d="M0,0 L24,0 L24,24 L0,24 L0,0 Z" fill="#ffffff" />
      <g transform="matrix(1 0 0 1 0.25 0)">
        <path
          d="M15.655,24 L23.5,24 L23.5,4.062 C20.757,-2.421,11.017,0.179,10.321,2.809 C12.73,1.463,14.735,1.191,15.655,3.326 L15.655,24 Z"
          fill="#2d2a68"
        />
        <path
          d="M7.845,0 L0,0 L0,19.938 C2.743,26.421,12.483,23.821,13.179,21.191 C10.77,22.537,8.765,22.809,7.845,20.674 L7.845,0 Z"
          fill="#2d2a68"
        />
        <path
          d="M15.592,12 C15.592,14.102,13.866,15.817,11.75,15.817 C9.634,15.817,7.908,14.102,7.908,12 C7.908,9.898,9.634,8.183,11.75,8.183 C13.866,8.183,15.592,9.898,15.592,12 Z"
          fill="#2d2a68"
        />
      </g>
    </g>
  </svg>
);

export default BankSaderat;
