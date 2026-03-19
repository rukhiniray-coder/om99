import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChemistryMessageProps {
  content: string;
  role: 'user' | 'model';
}

export const ChemistryMessage: React.FC<ChemistryMessageProps> = ({ content, role }) => {
  if (role === 'user') {
    return (
      <div className="flex justify-end mb-4">
        <div className="bg-emerald-600 text-white px-4 py-2 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
          {content}
        </div>
      </div>
    );
  }

  // Parse the content for ### [VISUAL DATA PANEL]
  const visualPanelMarker = "### [VISUAL DATA PANEL]";
  const parts = content.split(visualPanelMarker);
  const mainContent = parts[0].trim();
  const visualPanelContent = parts.length > 1 ? parts[1].trim() : null;

  return (
    <div className="flex flex-col mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="bg-white border border-indigo-100 p-6 rounded-3xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
            
            <div className="prose prose-indigo max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  p: ({ children }) => <p className="mb-4 leading-relaxed text-slate-700">{children}</p>,
                  strong: ({ children }) => <strong className="font-bold text-indigo-900">{children}</strong>,
                  pre: ({ children }) => <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto font-mono text-sm mb-4">{children}</pre>,
                  table: ({ children }) => (
                    <div className="overflow-x-auto mb-4">
                      <table className="min-w-full divide-y divide-slate-200 border border-slate-200 rounded-lg">
                        {children}
                      </table>
                    </div>
                  ),
                }}
              >
                {mainContent}
              </ReactMarkdown>
            </div>

            {visualPanelContent && (
              <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-800 mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                  Visual Data Panel
                </h4>
                <div className="prose prose-sm prose-indigo max-w-none text-indigo-900">
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {visualPanelContent}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
