import type { AnchorHTMLAttributes, ReactNode } from "react";
import { safeExternalUrl } from "@/lib/utilities/url";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & {
  href: string;
  children: ReactNode;
};

/** External links: validated https URL, new tab, no opener, no referrer leak. */
export function ExternalLink({ href, children, ...rest }: Props) {
  const safe = safeExternalUrl(href);
  if (!safe) return <span {...rest}>{children}</span>;
  return (
    <a href={safe} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
