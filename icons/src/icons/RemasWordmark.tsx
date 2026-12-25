import type { Icon } from "iconsax-reactjs";

const RemasWordmark: Icon = ({
  size = 24,
  color = "#D4A52A",
  variant: _variant,
  width,
  height,
  ref,
  ...rest
}) => (
  <svg
    preserveAspectRatio="none"
    overflow="visible"
    viewBox="0 0 48 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    ref={ref}
    width={width ?? size}
    height={height ?? size}
    {...rest}>
    <g id="Logo">
      <path
        id="Vector"
        d="M36.8572 10.2385C36.8572 10.2385 37.6325 12.9977 35.8044 15.1792C34.7517 16.4371 33.1174 17.0224 31.4794 16.9426C29.6324 16.8514 27.1962 16.0951 26.763 12.8418C26.763 12.8418 25.8166 8.50543 30.9435 6.69258L24.0038 0.197479L17.064 6.69258C22.1909 8.50543 21.2446 12.8418 21.2446 12.8418C20.8151 16.0989 18.379 16.8514 16.5281 16.9426C14.8901 17.0224 13.2559 16.4371 12.2031 15.1792C10.3751 12.9977 11.1504 10.2385 11.1504 10.2385L0.505127 6.21752L10.0445 23.8025H37.9555L47.4948 6.21752L36.8496 10.2385H36.8572Z"
        fill={color}
      />
    </g>
  </svg>
);

export default RemasWordmark;
