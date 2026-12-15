import { useRef, type RefObject, type ReactNode } from "react";
import { useMagneticTilt } from "../../hooks/useMagneticTilt";

interface Props {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  tilt?: boolean;
}

export default function SystemCard({
  children,
  className = "",
  as = "div",
  tilt = false,
}: Props) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  useMagneticTilt(tilt ? ref : { current: null });

  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      className={`gh-panel relative ${className}`}
    >
      {children}
    </Tag>
  );
}
