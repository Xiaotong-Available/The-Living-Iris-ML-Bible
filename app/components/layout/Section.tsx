import type { ReactNode } from 'react';

export default function Section({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section className="section">
      <div className="page-shell">
        <div className="section-heading">
          <div className="section-title">{title}</div>
          {lead && <div className="section-lead">{lead}</div>}
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}

