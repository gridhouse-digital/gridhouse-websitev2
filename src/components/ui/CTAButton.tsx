import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  icon?: string;
  className?: string;
}

interface ButtonProps extends BaseProps {
  to?: undefined;
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

interface InternalLinkProps extends BaseProps {
  to: string;
  href?: undefined;
}

interface ExternalLinkProps extends BaseProps {
  href: string;
  to?: undefined;
}

type Props = ButtonProps | InternalLinkProps | ExternalLinkProps;

const VARIANTS: Record<Variant, string> = {
  primary: "gh-btn-primary",
  secondary: "gh-btn-secondary",
  ghost: "gh-btn-ghost",
};

const BASE = "group gh-btn";

export default function CTAButton(props: Props) {
  const { children, variant = "primary", icon, className = "" } = props;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <Icon icon={icon} className="w-4 h-4" aria-hidden />}
    </>
  );
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    );
  }
  if ("href" in props && props.href) {
    return (
      <a
        href={props.href}
        className={cls}
        target={props.href.startsWith("http") ? "_blank" : undefined}
        rel={props.href.startsWith("http") ? "noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }
  const btn = props as ButtonProps;
  return (
    <button
      type={btn.type ?? "button"}
      onClick={btn.onClick}
      disabled={btn.disabled}
      className={`${cls} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {inner}
    </button>
  );
}
