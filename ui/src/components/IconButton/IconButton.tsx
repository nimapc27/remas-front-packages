import { Button, type ButtonProps } from "../Button";

export interface IconButtonProps
  extends Omit<ButtonProps, "iconOnly" | "leftIcon" | "rightIcon"> {
  "aria-label": string;
}

export function IconButton({ ...props }: IconButtonProps) {
  return <Button iconOnly {...props} />;
}
