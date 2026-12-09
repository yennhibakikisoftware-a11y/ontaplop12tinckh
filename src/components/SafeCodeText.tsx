import React from 'react';

interface SafeCodeTextProps {
  text: string;
  className?: string;
}

/**
 * Hiển thị văn bản có chứa thẻ HTML hoặc mã nguồn một cách an toàn tuyệt đối
 * (không dùng dangerouslySetInnerHTML, không thực thi thẻ HTML trong trình duyệt).
 */
export const SafeCodeText: React.FC<SafeCodeTextProps> = ({ text, className = '' }) => {
  // Tách chuỗi theo `code` hoặc các thẻ HTML dạng <...> / <!--...-->
  const tokenRegex = /(`[^`]+`|<!--[\s\S]*?-->|<\/?[a-zA-Z!][^>]*>)/g;
  const parts = text.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (!part) return null;

        const isBacktickCode = part.startsWith('`') && part.endsWith('`') && part.length >= 2;
        const isHtmlTag =
          (part.startsWith('<!--') && part.endsWith('-->')) ||
          (part.startsWith('<') && part.endsWith('>') && part.length >= 3);

        if (isBacktickCode) {
          const clean = part.slice(1, -1);
          return (
            <code
              key={index}
              className="mx-0.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-[#2563EB] dark:bg-slate-800 dark:text-sky-300"
            >
              {clean}
            </code>
          );
        }

        if (isHtmlTag) {
          return (
            <code
              key={index}
              className="mx-0.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-[#C2410C] dark:bg-slate-800 dark:text-orange-300"
            >
              {part}
            </code>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
};

interface SafeCodeBlockProps {
  code: string;
  label?: string;
}

export const SafeCodeBlock: React.FC<SafeCodeBlockProps> = ({
  code,
  label = 'Ví dụ minh họa HTML',
}) => {
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700">
      <div className="border-b border-slate-800 bg-slate-950/60 px-4 py-2 text-xs font-medium text-slate-400">
        {label}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-sky-200">
        <code>{code}</code>
      </pre>
    </div>
  );
};
