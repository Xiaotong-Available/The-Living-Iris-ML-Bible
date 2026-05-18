import { ReactNode } from 'react';

export default function VizPanel({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">{title}</div>
        {desc && <div className="panel-desc">{desc}</div>}
      </div>
      <div style={{ minHeight: 240 }}>{children}</div>
    </div>
  );
}

