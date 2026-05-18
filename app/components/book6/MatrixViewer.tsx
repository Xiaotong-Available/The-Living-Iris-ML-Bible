'use client';
import React from 'react';

type MatrixViewerProps = {
  data?: Array<Record<string, any>>;
  maxRows?: number;
};

export default function MatrixViewer({ data, maxRows = 10 }: MatrixViewerProps) {
  const rows = data || [];
  const keys = rows.length ? Object.keys(rows[0]) : [];

  return (
    <div className="bg-white rounded shadow-sm p-3 text-sm">
      <div className="font-semibold mb-2">Matrix Viewer</div>
      {rows.length === 0 ? (
        <div className="text-xs text-slate-500">No data provided — this is a placeholder for the matrix/table viewer.</div>
      ) : (
        <>
          <div className="overflow-auto border rounded">
            <table className="min-w-full table-auto text-xs">
              <thead>
                <tr className="bg-slate-50">
                  {keys.map(k => <th key={k} className="px-2 py-1 text-left">{k}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, maxRows).map((r, i) => (
                  <tr key={i} className={i%2===0 ? 'bg-white' : 'bg-slate-50'}>
                    {keys.map(k => <td key={k} className="px-2 py-1">{String(r[k])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 text-xs text-slate-600">Showing {Math.min(rows.length, maxRows)} of {rows.length} rows</div>
        </>
      )}
    </div>
  );
}


