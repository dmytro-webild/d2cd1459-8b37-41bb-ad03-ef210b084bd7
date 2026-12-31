import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
};

const isInternalRoute = (href: string) =>
  href.startsWith("/") && !href.startsWith("//");

export default function SmartLink({ href, children, ...props }: SmartLinkProps) {
  if (isInternalRoute(href)) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
