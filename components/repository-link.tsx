import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { repositoryUrl } from "@/lib/site-config";

type RepositoryLinkProps = {
  children: ReactNode;
  className?: string;
  path?: string;
  mode?: "view" | "edit";
  fallbackHref?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function RepositoryLink({
  children,
  className,
  path,
  mode = "view",
  fallbackHref = "/contribute",
  onClick,
}: RepositoryLinkProps) {
  const href = repositoryUrl(path, mode);

  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={fallbackHref} onClick={onClick}>
      {children}
    </Link>
  );
}
