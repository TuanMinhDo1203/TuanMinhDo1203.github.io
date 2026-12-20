import type { ReactNode } from "react";
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>{children}</div>
  );
}
export function SectionTitle({
  title,
  children,
}: {
  title: string;
  label?: string;
  index?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-title-copy">
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
