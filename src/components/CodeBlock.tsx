import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../utils/download';

interface CodeBlockProps {
  code: string;
  language?: 'dart' | 'yaml' | 'markdown' | 'bash' | 'text';
  filename?: string;
  showLineNumbers?: boolean;
  maxHeightClass?: string;
}

const DART_KEYWORDS = new Set([
  'import', 'export', 'class', 'extends', 'implements', 'const', 'final', 'late',
  'var', 'void', 'return', 'if', 'else', 'for', 'in', 'switch', 'case', 'break',
  'enum', 'extension', 'get', 'set', 'required', 'super', 'this', 'true', 'false',
  'null', 'new', 'async', 'await', 'static', 'override', 'Future', 'List', 'String',
  'int', 'double', 'bool', 'Widget', 'BuildContext', 'State', 'StatefulWidget',
  'StatelessWidget', 'Key', 'VoidCallback', 'ValueChanged', 'Color', 'DateTime',
  'Duration', 'IconData',
]);

function renderDartLine(line: string) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('//') || trimmed.startsWith('#')) {
    return <span className="text-[#64748B] italic">{line}</span>;
  }

  const parts = line.split(/('(?:\\'|[^'])*'|"(?:\\"|[^"])*"|\b[A-Za-z_]\w*\b|@\w+)/g);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("'") || part.startsWith('"')) {
      return (
        <span key={idx} className="text-[#0F766E]">
          {part}
        </span>
      );
    }
    if (part.startsWith('@')) {
      return (
        <span key={idx} className="text-[#B45309]">
          {part}
        </span>
      );
    }
    if (DART_KEYWORDS.has(part)) {
      return (
        <span key={idx} className="text-[#0553B1] font-medium">
          {part}
        </span>
      );
    }
    if (/^[A-Z][A-Za-z0-9_]*$/.test(part)) {
      return (
        <span key={idx} className="text-[#1E40AF]">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderSimpleLine(line: string, language: string) {
  if (language === 'dart') {
    return renderDartLine(line);
  }
  const trimmed = line.trimStart();
  if (trimmed.startsWith('#')) {
    return <span className="text-[#64748B] italic">{line}</span>;
  }
  if (language === 'yaml' && /^[\s]*[a-zA-Z0-9_-]+:/.test(line)) {
    const colonIndex = line.indexOf(':');
    return (
      <>
        <span className="text-[#0553B1] font-medium">{line.slice(0, colonIndex + 1)}</span>
        <span className="text-[#0F766E]">{line.slice(colonIndex + 1)}</span>
      </>
    );
  }
  return line;
}

export function CodeBlock({
  code,
  language = 'dart',
  filename,
  showLineNumbers = true,
  maxHeightClass = 'max-h-[580px]',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = code.split('\n');

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="text-xs font-mono text-[#475569] truncate">
          {filename || language}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {filename && (
            <button
              type="button"
              onClick={() => downloadTextFile(filename.split('/').pop() || filename, code)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#EFF3F8] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Save
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#0553B1] hover:bg-[#EBF3FC] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div className={`overflow-auto code-scroll ${maxHeightClass} bg-[#FCFDFF]`}>
        <pre className="p-4 text-[13px] leading-6 font-mono text-[#0F172A] tabular-nums">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex">
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="select-none w-9 pr-4 text-right text-[#94A3B8] shrink-0"
                  >
                    {idx + 1}
                  </span>
                )}
                <span className="whitespace-pre flex-1">{renderSimpleLine(line, language) || ' '}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
