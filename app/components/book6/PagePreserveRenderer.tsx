'use client';
import React, { useMemo, useState } from 'react';

type Props = {
  rawMarkdown: string;
  title?: string;
  pageSlots?: { [pageIndex: number]: React.ReactNode };
  sectionSlots?: { [sectionId: string]: React.ReactNode };
  renderAll?: boolean;
};

function splitPages(raw: string) {
  const lines = raw.split(/\r?\n/);
  const pages: string[] = [];
  let cur: string[] = [];
  for (const line of lines) {
    if (/^--- Page \d+ ---$/.test(line.trim())) {
      if (cur.length) {
        pages.push(cur.join('\n'));
        cur = [];
      } else {
        // push empty page marker (preserve)
        pages.push('');
      }
    } else {
      cur.push(line);
    }
  }
  if (cur.length) pages.push(cur.join('\n'));
  return pages;
}

export default function PagePreserveRenderer({ rawMarkdown, title, pageSlots, sectionSlots, renderAll }: Props) {
  const pages = useMemo(() => splitPages(rawMarkdown), [rawMarkdown]);
  const [idx, setIdx] = useState(0);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <div className="text-xs text-slate-500">保留原始分页与页眉/页脚样式</div>
        </div>
        {!renderAll ? (
          <div className="flex items-center gap-2">
            <button className="px-2 py-1 bg-slate-100 rounded" onClick={() => setIdx(0)}>First</button>
            <button className="px-2 py-1 bg-slate-100 rounded" onClick={() => setIdx(i => Math.max(0, i-1))}>Prev</button>
            <div className="px-3 py-1 bg-white rounded border text-sm">{idx+1} / {pages.length}</div>
            <button className="px-2 py-1 bg-slate-100 rounded" onClick={() => setIdx(i => Math.min(pages.length-1, i+1))}>Next</button>
            <button className="px-2 py-1 bg-slate-100 rounded" onClick={() => setIdx(pages.length-1)}>Last</button>
          </div>
        ) : null}
      </div>

      <div className="space-y-6">
        {pages.map((p, i) => {
          // determine section slots that match this page text (by heading like "2.1" or "2.1 标题")
          const sectionMatches: React.ReactNode[] = [];
          const sectionMap = (arguments[0] as any).sectionSlots || {};
          for (const key of Object.keys(sectionMap)) {
            const esc = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const reHeading = new RegExp('(^|\\n)#+\\s*' + esc, 'm');
            const reAnywhere = new RegExp('\\b' + esc + '\\b', 'm');
            if (reHeading.test(p) || reAnywhere.test(p)) {
              sectionMatches.push(sectionMap[key]);
            }
          }

          return (
            <section key={i} style={{ display: renderAll ? 'block' : (i===idx ? 'block' : 'none') }} className="mx-auto bg-white rounded shadow-sm p-4 page-box" >
              <div className="text-xs text-slate-400 mb-2 whitespace-pre-wrap" dangerouslySetInnerHTML={{__html: escapeToHtml(p)}} />
              {/* render slot if provided for this page */}
              {pageSlots && pageSlots[i] ? (
                <div className="mt-4">
                  {pageSlots[i]}
                </div>
              ) : null}
              {/* render section-based slots (inserted when a heading matching section id exists in page text) */}
              {sectionMatches.length ? (
                <div className="mt-4 space-y-4">
                  {sectionMatches.map((s, idxs) => <div key={idxs}>{s}</div>)}
                </div>
              ) : null}
              <footer className="mt-4 text-right text-xs text-slate-500">Page {i+1}</footer>
            </section>
          );
        })}
      </div>
      <style jsx>{`
        .page-box {
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 1px 8px rgba(15,23,42,0.04);
          border: 1px solid rgba(15,23,42,0.04);
          padding: 18px;
        }
        @media print {
          .page-box {
            page-break-after: always;
            box-shadow: none;
            border: none;
          }
        }
      `}</style>
    </div>
  );
}

function escapeToHtml(s: string) {
  // simple escape + preserve multiple spaces and newlines using <br>
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // convert sequences of two or more spaces to &nbsp; pairs for preservation
  const sp = esc.replace(/  +/g, (m) => m.split('').map((c) => c === ' ' ? '&nbsp;' : c).join(''));
  return sp.replace(/\r?\n/g, '<br/>');
}


