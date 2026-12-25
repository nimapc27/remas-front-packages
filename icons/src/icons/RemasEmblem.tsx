import type { Icon } from "iconsax-reactjs";

const RemasEmblem: Icon = ({
  size = 24,
  color = "white",
  variant: _variant,
  width,
  height,
  ref,
  ...rest
}) => (
  <svg
    preserveAspectRatio="none"
    overflow="visible"
    viewBox="0 0 13.7632 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    ref={ref}
    width={width ?? size}
    height={height ?? size}
    {...rest}>
    <path
      id="Vector"
      d="M6.88166 16C9.54471 11.0606 13.7632 8 13.7632 8C10.0175 5.53654 6.88166 0 6.88166 0C6.88166 0 3.74569 5.53654 0 8C0 8 4.21861 11.0606 6.88166 16Z"
      fill={color}
      fillOpacity="0.3"
    />
  </svg>
);

export default RemasEmblem;
