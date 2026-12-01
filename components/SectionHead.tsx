import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
};

export default function SectionHead({ eyebrow, title, children }: Props) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow center">{eyebrow}</span>
      <h2>{title}</h2>
      {children ? <p className="lead">{children}</p> : null}
    </div>
  );
}
